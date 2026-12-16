-- =============================================================
-- LUGGO25 Giveaway Club — Database Schema
-- =============================================================

-- Giveaways
CREATE TABLE IF NOT EXISTS giveaways (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  prize_description TEXT NOT NULL,
  prize_value DECIMAL,
  prize_image_url TEXT,
  type TEXT NOT NULL CHECK (type IN ('daily','weekly','monthly','special')),
  starts_at TIMESTAMPTZ NOT NULL,
  ends_at TIMESTAMPTZ NOT NULL,
  drawn_at TIMESTAMPTZ,
  max_entries_per_user INT DEFAULT 1,
  sponsor_name TEXT,
  sponsor_logo_url TEXT,
  sponsor_link TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','active','drawing','completed','cancelled')),
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Entries with entry_source enum
CREATE TABLE IF NOT EXISTS giveaway_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  giveaway_id UUID NOT NULL REFERENCES giveaways(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id),
  entry_source TEXT NOT NULL CHECK (entry_source IN ('free','promo_code','campaign_activity','admin_manual')),
  entry_count INT NOT NULL DEFAULT 1,
  notes TEXT, -- admin notes for manual entries
  added_by UUID REFERENCES auth.users(id), -- for admin_manual entries
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(giveaway_id, user_id, entry_source)
);

-- Winners with auditable draw
CREATE TABLE IF NOT EXISTS giveaway_winners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  giveaway_id UUID NOT NULL REFERENCES giveaways(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id),
  entry_id UUID REFERENCES giveaway_entries(id),
  drawn_at TIMESTAMPTZ DEFAULT now(),
  draw_method TEXT NOT NULL CHECK (draw_method IN ('random','admin_override')),
  draw_seed TEXT, -- for random: the seed used
  draw_proof TEXT, -- hash of participants + seed for verification
  announced BOOLEAN DEFAULT false,
  admin_notes TEXT, -- for admin_override
  UNIQUE(giveaway_id, user_id)
);

-- Configurable entry rules per giveaway
CREATE TABLE IF NOT EXISTS giveaway_entry_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  giveaway_id UUID NOT NULL REFERENCES giveaways(id) ON DELETE CASCADE,
  rule_type TEXT NOT NULL CHECK (rule_type IN ('free','promo_code','campaign_activity')),
  rule_config JSONB DEFAULT '{}',
  extra_entries INT DEFAULT 1,
  description TEXT NOT NULL,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Admin audit log for giveaway actions
CREATE TABLE IF NOT EXISTS giveaway_audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  giveaway_id UUID REFERENCES giveaways(id),
  actor_id UUID NOT NULL REFERENCES auth.users(id),
  action TEXT NOT NULL, -- 'create','edit','delete','add_entry','remove_entry','draw','announce','admin_override'
  details JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_giveaways_status ON giveaways(status);
CREATE INDEX IF NOT EXISTS idx_giveaways_slug ON giveaways(slug);
CREATE INDEX IF NOT EXISTS idx_entries_giveaway ON giveaway_entries(giveaway_id);
CREATE INDEX IF NOT EXISTS idx_entries_user ON giveaway_entries(user_id);
CREATE INDEX IF NOT EXISTS idx_winners_giveaway ON giveaway_winners(giveaway_id);
CREATE INDEX IF NOT EXISTS idx_audit_giveaway ON giveaway_audit_log(giveaway_id);

-- RLS policies
ALTER TABLE giveaways ENABLE ROW LEVEL SECURITY;
ALTER TABLE giveaway_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE giveaway_winners ENABLE ROW LEVEL SECURITY;
ALTER TABLE giveaway_entry_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE giveaway_audit_log ENABLE ROW LEVEL SECURITY;

-- Public can read active giveaways
CREATE POLICY "Anyone can view active giveaways" ON giveaways FOR SELECT USING (status = 'active' OR status = 'completed');
-- Users can read their own entries
CREATE POLICY "Users can view own entries" ON giveaway_entries FOR SELECT USING (auth.uid() = user_id);
-- Users can insert free entries
CREATE POLICY "Users can enter giveaways" ON giveaway_entries FOR INSERT WITH CHECK (auth.uid() = user_id AND entry_source = 'free');
-- Public can view winners
CREATE POLICY "Anyone can view winners" ON giveaway_winners FOR SELECT USING (announced = true);
-- Public can view entry rules
CREATE POLICY "Anyone can view entry rules" ON giveaway_entry_rules FOR SELECT USING (active = true);
