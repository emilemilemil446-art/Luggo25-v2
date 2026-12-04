import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import type { NewsArticle } from "@/data/news";

export const dynamic = "force-dynamic";

const DATA_PATH = path.join(process.cwd(), "data", "news.json");

interface NewsData {
  articles: NewsArticle[];
}

function readData(): NewsData {
  const raw = fs.readFileSync(DATA_PATH, "utf-8");
  return JSON.parse(raw);
}

/* GET /api/news?category=slots */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");

  const data = readData();

  let articles = data.articles.filter((a) => a.active);

  if (category && category !== "all") {
    articles = articles.filter((a) => a.category === category);
  }

  // Sort by published_at descending (newest first)
  articles.sort(
    (a, b) =>
      new Date(b.published_at).getTime() - new Date(a.published_at).getTime()
  );

  // Return without full content in list view
  const list = articles.map(({ content: _content, ...rest }) => rest);

  return NextResponse.json({ articles: list });
}
