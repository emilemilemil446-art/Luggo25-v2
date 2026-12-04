import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import type { Clip } from "@/data/clips";

export const dynamic = "force-dynamic";

const DATA_PATH = path.join(process.cwd(), "data", "clips.json");

interface ClipData {
  clips: Clip[];
}

function readData(): ClipData {
  try {
    const raw = fs.readFileSync(DATA_PATH, "utf-8");
    return JSON.parse(raw);
  } catch {
    return { clips: [] };
  }
}

/* GET /api/clips?game=sweet-bonanza */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const game = searchParams.get("game");

  const data = readData();

  let clips = data.clips;

  if (game) {
    const g = game.toLowerCase();
    clips = clips.filter((c) => c.game.toLowerCase().includes(g));
  }

  // Sort by created_at descending
  clips.sort(
    (a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  return NextResponse.json({
    clips,
    status: clips.length === 0 ? "LuggoClip integration pending" : "active",
  });
}
