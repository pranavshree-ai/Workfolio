import type { Metadata } from "next";
import { SITE_CONFIG } from "./site";
import { contentHref } from "./utils";
import type { ContentItem } from "./types";

export function buildPageMetadata(input: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  image?: string;
  noindex?: boolean;
}): Metadata {
  const canonical = `${SITE_CONFIG.url}${input.path === "/" ? "" : input.path}`;
  const ogImage = input.image
    ? input.image.startsWith("http")
      ? input.image
      : `${SITE_CONFIG.url}${input.image}`
    : `${SITE_CONFIG.url}/images/project-grgpt.png`;

  const shouldNoIndex = Boolean(input.noindex || SITE_CONFIG.isPreview);

  return {
    title: input.title,
    description: input.description,
    alternates: {
      canonical,
    },
    robots: shouldNoIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: input.title,
      description: input.description,
      url: canonical,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      type: input.type || "website",
      publishedTime: input.publishedTime,
      modifiedTime: input.modifiedTime,
      images: [{ url: ogImage, alt: input.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [ogImage],
    },
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.author.name,
    url: SITE_CONFIG.parentPortfolioUrl,
    image: `${SITE_CONFIG.url}${SITE_CONFIG.author.photo}`,
    jobTitle: SITE_CONFIG.author.role,
    description: SITE_CONFIG.author.bio,
    email: `mailto:${SITE_CONFIG.author.email}`,
    sameAs: SITE_CONFIG.author.sameAs,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pune",
      addressCountry: "IN",
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    author: personJsonLd(),
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_CONFIG.url}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.url}${item.path}`,
    })),
  };
}

export function contentJsonLd(item: ContentItem) {
  const url = `${SITE_CONFIG.url}${contentHref(item.type, item.slug)}`;
  const schemaType =
    item.type === "research"
      ? "ScholarlyArticle"
      : item.type === "article" || item.type === "case-study"
      ? "TechArticle"
      : "Article";

  return {
    "@context": "https://schema.org",
    "@type": schemaType,
    headline: item.title,
    description: item.summary,
    datePublished: item.date,
    dateModified: item.updated || item.date,
    url,
    mainEntityOfPage: url,
    author: {
      "@type": "Person",
      name: SITE_CONFIG.author.name,
      url: SITE_CONFIG.parentPortfolioUrl,
    },
    publisher: {
      "@type": "Person",
      name: SITE_CONFIG.author.name,
      url: SITE_CONFIG.parentPortfolioUrl,
    },
    keywords: item.tags.join(", "),
    ...(item.coverImage
      ? {
          image: item.coverImage.startsWith("http")
            ? item.coverImage
            : `${SITE_CONFIG.url}${item.coverImage}`,
        }
      : {}),
    ...(item.type === "research" && item.research?.abstract
      ? { abstract: item.research.abstract }
      : {}),
  };
}
