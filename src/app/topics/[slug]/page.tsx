import { getAllTopics, getContentByTopic } from "@/lib/content";
import { KNOWLEDGE_CATEGORIES } from "@/lib/site";
import { buildPageMetadata } from "@/lib/seo";
import { ListPageShell } from "@/components/ListPageShell";

export function generateStaticParams() {
  const fromTopics = getAllTopics().map((t) => ({ slug: t.slug }));
  const fromCats = KNOWLEDGE_CATEGORIES.map((c) => ({ slug: c.slug }));
  const seen = new Set<string>();
  return [...fromCats, ...fromTopics].filter((item) => {
    if (seen.has(item.slug)) return false;
    seen.add(item.slug);
    return true;
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = KNOWLEDGE_CATEGORIES.find((c) => c.slug === slug);
  const name = cat?.name || slug.replace(/-/g, " ");
  return buildPageMetadata({
    title: `${name} — Topic`,
    description:
      cat?.description ||
      `Articles, research working papers, experiments, and notes tagged with ${name}.`,
    path: `/topics/${slug}`,
  });
}

export default async function TopicDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = KNOWLEDGE_CATEGORIES.find((c) => c.slug === slug);
  const items = getContentByTopic(slug);
  const title =
    cat?.name ||
    slug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");

  return (
    <ListPageShell
      eyebrow="Topic"
      title={title}
      description={
        cat?.description ||
        `All published entries associated with "${title}".`
      }
      items={items}
      emptyMessage={`No published entries under "${title}" yet. Drafts remain hidden until reviewed.`}
    />
  );
}
