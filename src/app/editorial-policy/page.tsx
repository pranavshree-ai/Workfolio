import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Editorial Policy",
  description:
    "Standards for authorship, factual accuracy, working papers, AI assistance disclosure, and corrections on Work by Pranav Jadhav.",
  path: "/editorial-policy",
});

export default function EditorialPolicyPage() {
  return (
    <div className="px-3 py-6 sm:px-6 sm:py-8">
      <div className="editorial-sheet mx-auto max-w-[820px] rounded-3xl px-5 py-10 sm:px-10 sm:py-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9B482C]">
          Standards &amp; Transparency
        </p>
        <h1 className="mt-2 font-editorial text-5xl text-[#242420]">
          Editorial Policy
        </h1>
        <div className="prose-editorial mt-8">
          <h2>Authorship &amp; Factual Integrity</h2>
          <p>
            Every published article, case study, and working paper on Work by Pranav
            Jadhav is grounded in real projects, verified engineering records, or
            cited primary sources. No fabricated citations, DOIs, peer-review claims,
            or invented metrics are published.
          </p>

          <h2>Working Papers vs. Peer-Reviewed Research</h2>
          <p>
            Items in the Research section are explicitly labeled by status (such as
            <em> Working Paper · Not peer-reviewed</em> or <em>Technical Report</em>).
            Unpublished engineering preprints are never presented as journal
            publications.
          </p>

          <h2>AI Assistance Disclosure</h2>
          <p>
            When AI tools assist with drafting structure or editing prose, that fact
            is disclosed on the page. Technical claims, code snippets, and project
            details are manually reviewed before switching status from draft to
            published.
          </p>

          <h2>Corrections &amp; Updates</h2>
          <p>
            Each publication carries both a published date and an updated date. If
            you spot a factual mistake, broken link, or outdated benchmark, please
            reach out via the <a href="/contact">Contact page</a> so it can be
            corrected transparently.
          </p>
        </div>
      </div>
    </div>
  );
}
