import { createHash, randomUUID } from "crypto";
import { createServiceClient } from "@/lib/supabase-server";
import type {
  Giveaway,
  GiveawayWithMeta,
  GiveawayHistoryItem,
  GiveawayEntry,
  GiveawayWinner,
  GiveawayEntryRule,
  GiveawayAuditLog,
  EntrySource,
  CreateGiveawayBody,
  UpdateGiveawayBody,
  ParticipantRow,
} from "./types";

// =============================================================
// Helper — service client (bypasses RLS for server operations)
// =============================================================

function db() {
  return createServiceClient();
}

// =============================================================
// Public reads
// =============================================================

/**
 * Fetch all active giveaways with entry counts.
 */
export async function getActiveGiveaways(): Promise<GiveawayWithMeta[]> {
  const supabase = db();

  const { data: giveaways, error } = await supabase
    .from("giveaways")
    .select("*")
    .in("status", ["active"])
    .order("ends_at", { ascending: true });

  if (error) throw new Error(`Failed to fetch giveaways: ${error.message}`);
  if (!giveaways || giveaways.length === 0) return [];

  const ids = giveaways.map((g: Giveaway) => g.id);

  // Get aggregated entry counts per giveaway
  const { data: entryCounts, error: countError } = await supabase
    .from("giveaway_entries")
    .select("giveaway_id, entry_count")
    .in("giveaway_id", ids);

  if (countError) throw new Error(`Failed to fetch entry counts: ${countError.message}`);

  // Sum entry_count per giveaway
  const countMap: Record<string, number> = {};
  for (const row of entryCounts || []) {
    countMap[row.giveaway_id] = (countMap[row.giveaway_id] || 0) + row.entry_count;
  }

  return giveaways.map((g: Giveaway) => ({
    ...g,
    entry_count: countMap[g.id] || 0,
  }));
}

/**
 * Fetch a single giveaway by slug, including rules and entry count.
 */
export async function getGiveawayBySlug(slug: string, userId?: string): Promise<GiveawayWithMeta | null> {
  const supabase = db();

  const { data: giveaway, error } = await supabase
    .from("giveaways")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error || !giveaway) return null;

  // Fetch rules
  const { data: rules } = await supabase
    .from("giveaway_entry_rules")
    .select("*")
    .eq("giveaway_id", giveaway.id)
    .eq("active", true);

  // Fetch total entry count
  const { data: entries } = await supabase
    .from("giveaway_entries")
    .select("entry_count")
    .eq("giveaway_id", giveaway.id);

  const entryCount = (entries || []).reduce((sum: number, e: { entry_count: number }) => sum + e.entry_count, 0);

  // Fetch user's entries if userId provided
  let userEntries: GiveawayEntry[] = [];
  if (userId) {
    const { data } = await supabase
      .from("giveaway_entries")
      .select("*")
      .eq("giveaway_id", giveaway.id)
      .eq("user_id", userId);
    userEntries = data || [];
  }

  // Fetch winner if completed
  let winner: GiveawayWinner | null = null;
  if (giveaway.status === "completed") {
    const { data } = await supabase
      .from("giveaway_winners")
      .select("*")
      .eq("giveaway_id", giveaway.id)
      .eq("announced", true)
      .single();
    winner = data || null;
  }

  return {
    ...giveaway,
    entry_count: entryCount,
    rules: (rules as GiveawayEntryRule[]) || [],
    user_entries: userEntries,
    winner,
  };
}

/**
 * Completed giveaways with winner info.
 */
export async function getGiveawayHistory(): Promise<GiveawayHistoryItem[]> {
  const supabase = db();

  const { data: giveaways, error } = await supabase
    .from("giveaways")
    .select("*")
    .eq("status", "completed")
    .order("drawn_at", { ascending: false });

  if (error) throw new Error(`Failed to fetch history: ${error.message}`);
  if (!giveaways || giveaways.length === 0) return [];

  const ids = giveaways.map((g: Giveaway) => g.id);

  // Get winners
  const { data: winners } = await supabase
    .from("giveaway_winners")
    .select("giveaway_id, user_id, drawn_at")
    .in("giveaway_id", ids)
    .eq("announced", true);

  const winnerMap: Record<string, { user_id: string; drawn_at: string }> = {};
  for (const w of winners || []) {
    winnerMap[w.giveaway_id] = { user_id: w.user_id, drawn_at: w.drawn_at };
  }

  // Get entry counts
  const { data: entries } = await supabase
    .from("giveaway_entries")
    .select("giveaway_id, entry_count")
    .in("giveaway_id", ids);

  const countMap: Record<string, number> = {};
  for (const e of entries || []) {
    countMap[e.giveaway_id] = (countMap[e.giveaway_id] || 0) + e.entry_count;
  }

  return giveaways.map((g: Giveaway) => ({
    ...g,
    winner_user_id: winnerMap[g.id]?.user_id || null,
    winner_drawn_at: winnerMap[g.id]?.drawn_at || null,
    total_entries: countMap[g.id] || 0,
  }));
}

// =============================================================
// User actions
// =============================================================

/**
 * Enter a giveaway. Server-validated.
 * - Checks giveaway is active and within time window
 * - Checks user hasn't exceeded max_entries_per_user
 * - Validates entry source
 */
export async function enterGiveaway(
  giveawayId: string,
  userId: string,
  source: EntrySource = "free"
): Promise<GiveawayEntry> {
  const supabase = db();

  // Fetch giveaway
  const { data: giveaway, error: gError } = await supabase
    .from("giveaways")
    .select("*")
    .eq("id", giveawayId)
    .single();

  if (gError || !giveaway) throw new Error("Giveaway not found");
  if (giveaway.status !== "active") throw new Error("Giveaway is not active");

  const now = new Date();
  if (now < new Date(giveaway.starts_at)) throw new Error("Giveaway has not started yet");
  if (now > new Date(giveaway.ends_at)) throw new Error("Giveaway has ended");

  // Check existing entries for this user
  const { data: existing } = await supabase
    .from("giveaway_entries")
    .select("id, entry_source, entry_count")
    .eq("giveaway_id", giveawayId)
    .eq("user_id", userId);

  const totalUserEntries = (existing || []).reduce(
    (sum: number, e: { entry_count: number }) => sum + e.entry_count,
    0
  );

  if (totalUserEntries >= giveaway.max_entries_per_user) {
    throw new Error("Maximum entries reached for this giveaway");
  }

  // Check duplicate source
  const hasSameSource = (existing || []).some(
    (e: { entry_source: string }) => e.entry_source === source
  );
  if (hasSameSource) {
    throw new Error(`Already entered via ${source}`);
  }

  // Determine entry count from rules
  let entryCount = 1;
  if (source !== "free") {
    const { data: rules } = await supabase
      .from("giveaway_entry_rules")
      .select("extra_entries")
      .eq("giveaway_id", giveawayId)
      .eq("rule_type", source === "admin_manual" ? "free" : source)
      .eq("active", true)
      .single();

    if (rules) entryCount = rules.extra_entries;
  }

  // Insert entry
  const { data: entry, error: insertError } = await supabase
    .from("giveaway_entries")
    .insert({
      giveaway_id: giveawayId,
      user_id: userId,
      entry_source: source,
      entry_count: entryCount,
    })
    .select()
    .single();

  if (insertError) throw new Error(`Failed to enter: ${insertError.message}`);
  return entry as GiveawayEntry;
}

// =============================================================
// Draw algorithm
// =============================================================

/**
 * Draw a winner for a giveaway.
 *
 * Algorithm:
 * 1. Generate a cryptographic seed via crypto.randomUUID()
 * 2. Collect all entries with their entry_count (weight)
 * 3. Build a deterministic participant list string
 * 4. Create a proof hash: SHA-256(seed + participantListString)
 * 5. Use the seed to deterministically select a weighted random winner
 * 6. Store seed + proof for auditability
 *
 * Given the same seed + same participant list, the same winner is produced.
 */
export async function drawWinner(
  giveawayId: string,
  adminId: string
): Promise<GiveawayWinner> {
  const supabase = db();

  // Verify giveaway
  const { data: giveaway, error: gError } = await supabase
    .from("giveaways")
    .select("*")
    .eq("id", giveawayId)
    .single();

  if (gError || !giveaway) throw new Error("Giveaway not found");
  if (giveaway.status !== "active" && giveaway.status !== "drawing") {
    throw new Error("Giveaway must be active or in drawing state");
  }

  // Check no existing winner
  const { data: existingWinner } = await supabase
    .from("giveaway_winners")
    .select("id")
    .eq("giveaway_id", giveawayId)
    .single();

  if (existingWinner) throw new Error("Winner already drawn for this giveaway");

  // Set status to drawing
  await supabase
    .from("giveaways")
    .update({ status: "drawing" })
    .eq("id", giveawayId);

  // Get all entries
  const { data: entries, error: eError } = await supabase
    .from("giveaway_entries")
    .select("id, user_id, entry_count")
    .eq("giveaway_id", giveawayId)
    .order("created_at", { ascending: true });

  if (eError || !entries || entries.length === 0) {
    // Revert status
    await supabase
      .from("giveaways")
      .update({ status: "active" })
      .eq("id", giveawayId);
    throw new Error("No entries to draw from");
  }

  // Build deterministic participant string (sorted by entry id for reproducibility)
  const sortedEntries = [...entries].sort((a, b) => a.id.localeCompare(b.id));
  const participantString = sortedEntries
    .map((e) => `${e.id}:${e.user_id}:${e.entry_count}`)
    .join("|");

  // Generate seed
  const seed = randomUUID();

  // Create proof hash
  const proof = createHash("sha256")
    .update(seed + participantString)
    .digest("hex");

  // Weighted random selection using the seed
  // Convert seed to a deterministic number
  const seedHash = createHash("sha256").update(seed).digest("hex");
  const seedNumber = parseInt(seedHash.slice(0, 12), 16);

  // Build weighted pool
  const totalWeight = sortedEntries.reduce((sum, e) => sum + e.entry_count, 0);
  const target = seedNumber % totalWeight;

  let cumulative = 0;
  let winnerEntry = sortedEntries[0];
  for (const entry of sortedEntries) {
    cumulative += entry.entry_count;
    if (target < cumulative) {
      winnerEntry = entry;
      break;
    }
  }

  // Insert winner
  const { data: winner, error: wError } = await supabase
    .from("giveaway_winners")
    .insert({
      giveaway_id: giveawayId,
      user_id: winnerEntry.user_id,
      entry_id: winnerEntry.id,
      draw_method: "random",
      draw_seed: seed,
      draw_proof: proof,
      announced: false,
    })
    .select()
    .single();

  if (wError) throw new Error(`Failed to record winner: ${wError.message}`);

  // Update giveaway status
  await supabase
    .from("giveaways")
    .update({ status: "completed", drawn_at: new Date().toISOString() })
    .eq("id", giveawayId);

  // Audit log
  await logAuditEvent(giveawayId, adminId, "draw", {
    winner_user_id: winnerEntry.user_id,
    winner_entry_id: winnerEntry.id,
    total_entries: entries.length,
    total_weight: totalWeight,
    seed,
    proof,
  });

  return winner as GiveawayWinner;
}

/**
 * Admin manually selects a winner (override).
 */
export async function adminOverrideWinner(
  giveawayId: string,
  userId: string,
  adminId: string,
  notes: string
): Promise<GiveawayWinner> {
  const supabase = db();

  // Check no existing winner
  const { data: existingWinner } = await supabase
    .from("giveaway_winners")
    .select("id")
    .eq("giveaway_id", giveawayId)
    .single();

  if (existingWinner) throw new Error("Winner already drawn for this giveaway");

  // Find user's entry (if any)
  const { data: entry } = await supabase
    .from("giveaway_entries")
    .select("id")
    .eq("giveaway_id", giveawayId)
    .eq("user_id", userId)
    .limit(1)
    .single();

  const { data: winner, error } = await supabase
    .from("giveaway_winners")
    .insert({
      giveaway_id: giveawayId,
      user_id: userId,
      entry_id: entry?.id || null,
      draw_method: "admin_override",
      admin_notes: notes,
      announced: false,
    })
    .select()
    .single();

  if (error) throw new Error(`Failed to set winner: ${error.message}`);

  // Update giveaway
  await supabase
    .from("giveaways")
    .update({ status: "completed", drawn_at: new Date().toISOString() })
    .eq("id", giveawayId);

  await logAuditEvent(giveawayId, adminId, "admin_override", {
    winner_user_id: userId,
    notes,
  });

  return winner as GiveawayWinner;
}

// =============================================================
// Admin operations
// =============================================================

/**
 * Get all participants/entries for a giveaway.
 */
export async function getParticipants(giveawayId: string): Promise<ParticipantRow[]> {
  const supabase = db();

  const { data, error } = await supabase
    .from("giveaway_entries")
    .select("id, user_id, entry_source, entry_count, notes, created_at")
    .eq("giveaway_id", giveawayId)
    .order("created_at", { ascending: true });

  if (error) throw new Error(`Failed to fetch participants: ${error.message}`);

  return (data || []).map((row) => ({
    entry_id: row.id,
    user_id: row.user_id,
    entry_source: row.entry_source,
    entry_count: row.entry_count,
    notes: row.notes,
    created_at: row.created_at,
  }));
}

/**
 * Admin adds a manual entry for a user.
 */
export async function addManualEntry(
  giveawayId: string,
  userId: string,
  adminId: string,
  notes?: string,
  entryCount: number = 1
): Promise<GiveawayEntry> {
  const supabase = db();

  const { data: entry, error } = await supabase
    .from("giveaway_entries")
    .insert({
      giveaway_id: giveawayId,
      user_id: userId,
      entry_source: "admin_manual",
      entry_count: entryCount,
      notes: notes || null,
      added_by: adminId,
    })
    .select()
    .single();

  if (error) throw new Error(`Failed to add entry: ${error.message}`);

  await logAuditEvent(giveawayId, adminId, "add_entry", {
    target_user_id: userId,
    entry_count: entryCount,
    notes,
  });

  return entry as GiveawayEntry;
}

/**
 * Admin removes an entry with reason.
 */
export async function removeEntry(
  entryId: string,
  adminId: string,
  reason: string
): Promise<void> {
  const supabase = db();

  // Fetch entry first for audit
  const { data: entry, error: fetchError } = await supabase
    .from("giveaway_entries")
    .select("*")
    .eq("id", entryId)
    .single();

  if (fetchError || !entry) throw new Error("Entry not found");

  const { error } = await supabase
    .from("giveaway_entries")
    .delete()
    .eq("id", entryId);

  if (error) throw new Error(`Failed to remove entry: ${error.message}`);

  await logAuditEvent(entry.giveaway_id, adminId, "remove_entry", {
    entry_id: entryId,
    target_user_id: entry.user_id,
    entry_source: entry.entry_source,
    reason,
  });
}

/**
 * Create a new giveaway.
 */
export async function createGiveaway(
  body: CreateGiveawayBody,
  adminId: string
): Promise<Giveaway> {
  const supabase = db();

  const { rules, ...giveawayData } = body;

  const { data: giveaway, error } = await supabase
    .from("giveaways")
    .insert({
      ...giveawayData,
      status: giveawayData.status || "draft",
      max_entries_per_user: giveawayData.max_entries_per_user || 1,
      created_by: adminId && adminId.includes("-") && adminId.length > 30 ? adminId : null,
    })
    .select()
    .single();

  if (error) throw new Error(`Failed to create giveaway: ${error.message}`);

  // Insert rules if provided
  if (rules && rules.length > 0) {
    const ruleInserts = rules.map((r) => ({
      giveaway_id: giveaway.id,
      rule_type: r.rule_type,
      rule_config: r.rule_config || {},
      extra_entries: r.extra_entries || 1,
      description: r.description,
      active: r.active ?? true,
    }));

    await supabase.from("giveaway_entry_rules").insert(ruleInserts);
  }

  await logAuditEvent(giveaway.id, adminId, "create", {
    title: giveaway.title,
    slug: giveaway.slug,
  });

  return giveaway as Giveaway;
}

/**
 * Update a giveaway.
 */
export async function updateGiveaway(
  body: UpdateGiveawayBody,
  adminId: string
): Promise<Giveaway> {
  const supabase = db();

  const { id, rules, ...updates } = body;

  const { data: giveaway, error } = await supabase
    .from("giveaways")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();

  if (error) throw new Error(`Failed to update giveaway: ${error.message}`);

  await logAuditEvent(id, adminId, "edit", { updates });

  return giveaway as Giveaway;
}

/**
 * Delete a giveaway (cascades to entries, winners, rules via FK).
 */
export async function deleteGiveaway(
  giveawayId: string,
  adminId: string
): Promise<void> {
  const supabase = db();

  // Fetch for audit before delete
  const { data: giveaway } = await supabase
    .from("giveaways")
    .select("title, slug")
    .eq("id", giveawayId)
    .single();

  const { error } = await supabase
    .from("giveaways")
    .delete()
    .eq("id", giveawayId);

  if (error) throw new Error(`Failed to delete giveaway: ${error.message}`);

  await logAuditEvent(null, adminId, "delete", {
    giveaway_id: giveawayId,
    title: giveaway?.title,
    slug: giveaway?.slug,
  });
}

/**
 * Get all giveaways for admin (all statuses).
 */
export async function getAllGiveaways(): Promise<Giveaway[]> {
  const supabase = db();

  const { data, error } = await supabase
    .from("giveaways")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(`Failed to fetch giveaways: ${error.message}`);
  return (data || []) as Giveaway[];
}

/**
 * Announce a winner (make visible to public).
 */
export async function announceWinner(
  giveawayId: string,
  adminId: string
): Promise<void> {
  const supabase = db();

  const { error } = await supabase
    .from("giveaway_winners")
    .update({ announced: true })
    .eq("giveaway_id", giveawayId);

  if (error) throw new Error(`Failed to announce winner: ${error.message}`);

  await logAuditEvent(giveawayId, adminId, "announce", {});
}

// =============================================================
// Audit log
// =============================================================

export async function logAuditEvent(
  giveawayId: string | null,
  actorId: string,
  action: string,
  details: Record<string, unknown> = {}
): Promise<GiveawayAuditLog> {
  const supabase = db();

  // Skip audit log if actor is not a valid UUID (setup mode)
  const isValidUUID = actorId && actorId.includes("-") && actorId.length > 30;
  if (!isValidUUID) {
    return { id: "skip", giveaway_id: giveawayId, actor_id: actorId, action, details, created_at: new Date().toISOString() } as GiveawayAuditLog;
  }

  const { data, error } = await supabase
    .from("giveaway_audit_log")
    .insert({
      giveaway_id: giveawayId,
      actor_id: actorId,
      action,
      details,
    })
    .select()
    .single();

  if (error) {
    // Don't throw on audit failures — log but don't break the operation
    console.error("Audit log failed:", error.message);
    return {
      id: "",
      giveaway_id: giveawayId,
      actor_id: actorId,
      action,
      details,
      created_at: new Date().toISOString(),
    };
  }

  return data as GiveawayAuditLog;
}

/**
 * Get audit log for a giveaway.
 */
export async function getAuditLog(giveawayId: string): Promise<GiveawayAuditLog[]> {
  const supabase = db();

  const { data, error } = await supabase
    .from("giveaway_audit_log")
    .select("*")
    .eq("giveaway_id", giveawayId)
    .order("created_at", { ascending: false });

  if (error) throw new Error(`Failed to fetch audit log: ${error.message}`);
  return (data || []) as GiveawayAuditLog[];
}

/**
 * Export entries as CSV data (returns string).
 */
export async function exportEntriesCSV(giveawayId: string): Promise<string> {
  const participants = await getParticipants(giveawayId);

  const header = "entry_id,user_id,entry_source,entry_count,notes,created_at";
  const rows = participants.map((p) =>
    [
      p.entry_id,
      p.user_id,
      p.entry_source,
      p.entry_count,
      `"${(p.notes || "").replace(/"/g, '""')}"`,
      p.created_at,
    ].join(",")
  );

  return [header, ...rows].join("\n");
}
