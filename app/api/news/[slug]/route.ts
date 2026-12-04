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

/* GET /api/news/[slug] — returns full article with content */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  const data = readData();
  const article = data.articles.find(
    (a) => a.slug === slug && a.active
  );

  if (!article) {
    return NextResponse.json({ error: "Article not found" }, { status: 404 });
  }

  return NextResponse.json({ article });
}
