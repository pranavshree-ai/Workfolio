import { notFound } from "next/navigation";
import { COLLECTIONS, getAllContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import { ListPageShell } from "@/components/ListPageShell";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const col = COLLECTIONS.find((c) => c.slug === slug);
  if (!col) return {};
  return buildPageMetadata({
    title: `${col.title} — Collection`,
    description: col.description,
    path: `/collections/${col.slug}`,
  });
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const col = COLLECTIONS.find((c) => c.slug === slug);
  if (!col) notFound();

  const items = getAllContent({ includeDrafts: false }).filter(
    (item) => item.collection === col.slug
  );

  return (
    <ListPageShell
      eyebrow="Collection"
      title={col.title}
      description={col.description}
      items={items}
    />
  );
}
