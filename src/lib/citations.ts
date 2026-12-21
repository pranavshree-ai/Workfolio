import { SITE_CONFIG } from "./site";
import type { ContentItem } from "./types";

export function buildCitations(item: ContentItem): {
  bibtex: string;
  apa: string;
  plainText: string;
} {
  const year = new Date(item.date).getFullYear() || 2026;
  const authors = item.research?.authors?.length
    ? item.research.authors
    : [SITE_CONFIG.author.name];
  const url = `${SITE_CONFIG.url}/research/${item.slug}`;
  const key =
    item.research?.citationKey ||
    `jadhav${year}${item.slug.replace(/[^a-z0-9]/gi, "").slice(0, 14)}`;
  const statusNote = item.research?.statusLabel || "Working paper";

  const bibtex = `@misc{${key},
  author       = {${authors.join(" and ")}},
  title        = {${item.title}},
  year         = {${year}},
  howpublished = {${SITE_CONFIG.name} (${statusNote})},
  url          = {${url}},
  note         = {Accessed: ${new Date().toISOString().slice(0, 10)}}
}`;

  const apa = `${authors.join(", ")} (${year}). ${item.title} [${statusNote}]. ${SITE_CONFIG.name}. ${url}`;
  const plainText = `${authors.join(", ")}. "${item.title}." ${SITE_CONFIG.name}, ${statusNote}, ${year}. ${url}`;

  return { bibtex, apa, plainText };
}
