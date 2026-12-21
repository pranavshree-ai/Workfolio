import { getAllContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import { ListPageShell } from "@/components/ListPageShell";

export const metadata = buildPageMetadata({
  title: "Case Studies",
  description:
    "Product and engineering case studies detailing architecture decisions, constraints, and learnings from real systems.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  const items = getAllContent({ type: "case-study", includeDrafts: false });
  return (
    <ListPageShell
      eyebrow="Product & Systems Breakdowns"
      title="Case Studies"
      description="Behind-the-scenes architecture reviews and honest engineering trade-offs from real projects."
      items={items}
    />
  );
}
