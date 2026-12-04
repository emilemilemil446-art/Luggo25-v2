import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import type { SlotGame } from "@/data/slots";

export const dynamic = "force-dynamic";

const DATA_PATH = path.join(process.cwd(), "data", "slots.json");

interface SlotData {
  slots: SlotGame[];
}

function readData(): SlotData {
  const raw = fs.readFileSync(DATA_PATH, "utf-8");
  return JSON.parse(raw);
}

/* GET /api/slots?category=popular&provider=Pragmatic+Play&q=bonanza */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const provider = searchParams.get("provider");
  const query = searchParams.get("q");

  const data = readData();

  let slots = data.slots.filter((s) => s.active);

  if (category && category !== "all") {
    slots = slots.filter((s) => s.category === category);
  }

  if (provider) {
    slots = slots.filter(
      (s) => s.provider.toLowerCase() === provider.toLowerCase()
    );
  }

  if (query) {
    const q = query.toLowerCase();
    slots = slots.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.provider.toLowerCase().includes(q)
    );
  }

  return NextResponse.json({ slots });
}
