import { getAllContent } from "@/lib/content";
import { SITE_CONFIG } from "@/lib/site";
import { contentHref } from "@/lib/utils";

/**
 * Supplementary llms.txt discovery file for AI-powered search and research systems.
 * Note: This is an experimental convention, not a guaranteed ranking factor.
 */
export async function GET() {
  const articles = getAllContent({ type: "article", includeDrafts: false });
  const research = getAllContent({ type: "research", includeDrafts: false });
  const caseStudies = getAllContent({ type: "case-study", includeDrafts: false });
  const notes = getAllContent({ type: "note", includeDrafts: false });

  const formatList = (items: typeof articles) =>
    items
      .map(
        (item) =>
          `- [${item.title}](${SITE_CONFIG.url}${contentHref(item.type, item.slug)}): ${item.summary}`
      )
      .join("\n");

  const body = `# ${SITE_CONFIG.name}

> ${SITE_CONFIG.description}

- Author: ${SITE_CONFIG.author.name} (${SITE_CONFIG.author.role})
- Main Portfolio: ${SITE_CONFIG.parentPortfolioUrl}
- GitHub: ${SITE_CONFIG.author.github}
- LinkedIn: ${SITE_CONFIG.author.linkedin}
- RSS Feed: ${SITE_CONFIG.url}/rss.xml
- Sitemap: ${SITE_CONFIG.url}/sitemap.xml

## Research Working Papers (Not peer-reviewed)
${formatList(research)}

## Articles
${formatList(articles)}

## Case Studies
${formatList(caseStudies)}

## Digital Garden Notes
${formatList(notes)}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
