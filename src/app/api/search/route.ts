import { NextResponse } from "next/server";
import { getSearchIndex } from "@/lib/content";
import { searchDocuments } from "@/lib/search";
import type { ContentType } from "@/lib/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") || "";
  const typeParam = (searchParams.get("type") || "all") as ContentType | "all";
  const sortParam = (searchParams.get("sort") || "relevance") as
    | "relevance"
    | "newest"
    | "oldest";

  const docs = getSearchIndex();
  const results = searchDocuments(docs, {
    query,
    type: typeParam,
    sort: sortParam,
  }).map((r) => r.doc);

  return NextResponse.json({
    query,
    count: results.length,
    results: results.slice(0, 30),
  });
}
