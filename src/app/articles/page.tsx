import { getAllContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import { ListPageShell } from "@/components/ListPageShell";

export const metadata = buildPageMetadata({
  title: "Articles",
  description:
    "Long-form technical articles on RAG architecture, LLMOps, machine learning optimization, and software engineering.",
  path: "/articles",
});

export default function ArticlesPage() {
  const items = getAllContent({ type: "article", includeDrafts: false });
  return (
    <ListPageShell
      eyebrow="Essays & Technical Guides"
      title="Articles"
      description="In-depth engineering write-ups covering retrieval pipelines, evaluation frameworks, quantized inference, and execution-first workflows."
      items={items}
    />
  );
}
