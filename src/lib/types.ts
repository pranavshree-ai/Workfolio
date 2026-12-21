export type ContentType =
  | "article"
  | "research"
  | "note"
  | "experiment"
  | "case-study";

export type ContentStatus = "published" | "draft";

export type NoteMaturity = "seed" | "budding" | "evergreen";

export type ResearchKind =
  | "working-paper"
  | "technical-report"
  | "literature-review"
  | "experimental-study"
  | "research-summary";

export interface ContentReference {
  title: string;
  url?: string;
  authors?: string;
  year?: string;
}

export interface ContentFaq {
  question: string;
  answer: string;
}

export interface ResearchMeta {
  kind: ResearchKind;
  statusLabel: string;
  authors: string[];
  abstract: string;
  keywords: string[];
  researchQuestion?: string;
  methodology?: string;
  limitations?: string;
  datasetUrl?: string;
  codeUrl?: string;
  version?: string;
  pdfUrl?: string;
  citationKey?: string;
}

export interface ContentFrontmatter {
  id: string;
  title: string;
  subtitle?: string;
  slug: string;
  type: ContentType;
  status: ContentStatus;
  featured?: boolean;
  date: string;
  updated?: string;
  category: string;
  categorySlug: string;
  tags: string[];
  collection?: string;
  summary: string;
  directAnswer?: string;
  keyTakeaways?: string[];
  coverImage?: string;
  coverAlt?: string;
  noteColor?: "yellow" | "lavender" | "mint" | "blue" | "peach";
  noteMaturity?: NoteMaturity;
  aiDisclosure?: string;
  references?: ContentReference[];
  faqs?: ContentFaq[];
  research?: ResearchMeta;
  canonicalUrl?: string;
  seoTitle?: string;
  seoDescription?: string;
}

export interface ContentItem extends ContentFrontmatter {
  content: string;
  readingTime: string;
  readingMinutes: number;
  filePath?: string;
  wordCount: number;
}

export interface HeadingItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface CollectionDef {
  slug: string;
  title: string;
  description: string;
  accentColor: string;
}

export interface SearchDocument {
  id: string;
  title: string;
  slug: string;
  type: ContentType;
  href: string;
  summary: string;
  category: string;
  categorySlug: string;
  tags: string[];
  date: string;
  readingTime: string;
  excerpt: string;
}
