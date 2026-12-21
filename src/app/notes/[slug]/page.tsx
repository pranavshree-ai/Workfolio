import { notFound } from "next/navigation";
import {
  getAdjacentContent,
  getAllContent,
  getContentBySlug,
  getRelatedContent,
} from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { buildPageMetadata } from "@/lib/seo";
import { DetailView } from "@/components/DetailView";

export function generateStaticParams() {
  return getAllContent({ type: "note", includeDrafts: false }).map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getContentBySlug("note", slug, false);
  if (!item) return {};
  return buildPageMetadata({
    title: item.title,
    description: item.summary,
    path: `/notes/${item.slug}`,
    type: "article",
    publishedTime: item.date,
    modifiedTime: item.updated,
  });
}

export default async function NoteDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getContentBySlug("note", slug, false);
  if (!item) notFound();

  const { html, headings } = await renderMarkdown(item.content);
  const related = getRelatedContent(item, 3);
  const { previous, next } = getAdjacentContent(item);

  return (
    <DetailView
      item={item}
      html={html}
      headings={headings}
      related={related}
      previous={previous}
      next={next}
    />
  );
}
