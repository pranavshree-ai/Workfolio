import { getAllContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import { ListPageShell } from "@/components/ListPageShell";

export const metadata = buildPageMetadata({
  title: "Experiments",
  description:
    "AI, ML, and systems experiments — documenting hypotheses, setups, observations, and trade-offs.",
  path: "/experiments",
});

export default function ExperimentsPage() {
  const items = getAllContent({ type: "experiment", includeDrafts: false });
  return (
    <ListPageShell
      eyebrow="Lab Notebook"
      title="Experiments"
      description="Hands-on AI/ML and engineering prototypes documenting what worked, what broke, and why."
      items={items}
    />
  );
}
