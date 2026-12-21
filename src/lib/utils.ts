import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { ContentType } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatDate(dateString: string): string {
  const d = new Date(dateString);
  if (Number.isNaN(d.getTime())) return dateString;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(d);
}

export function formatDateISO(dateString: string): string {
  const d = new Date(dateString);
  if (Number.isNaN(d.getTime())) return dateString;
  return d.toISOString();
}

export function contentHref(type: ContentType, slug: string): string {
  switch (type) {
    case "article":
      return `/articles/${slug}`;
    case "research":
      return `/research/${slug}`;
    case "note":
      return `/notes/${slug}`;
    case "experiment":
      return `/experiments/${slug}`;
    case "case-study":
      return `/case-studies/${slug}`;
  }
}

export function contentTypeLabel(type: ContentType): string {
  switch (type) {
    case "article":
      return "Article";
    case "research":
      return "Research";
    case "note":
      return "Note";
    case "experiment":
      return "Experiment";
    case "case-study":
      return "Case Study";
  }
}

export function categoryBgClass(categorySlug: string): string {
  switch (categorySlug) {
    case "llm-engineering":
    case "product-building":
      return "bg-[#F4DD86]/55 text-[#242420]";
    case "research":
    case "artificial-intelligence":
      return "bg-[#D8C7ED]/55 text-[#242420]";
    case "software-engineering":
    case "personal-notes":
      return "bg-[#CDE5D5]/55 text-[#242420]";
    case "machine-learning":
      return "bg-[#C8DFEE]/55 text-[#242420]";
    case "data-science":
      return "bg-[#F2C9AA]/55 text-[#242420]";
    default:
      return "bg-[#F7F5EF] text-[#242420]";
  }
}

export function noteColorHex(
  color?: "yellow" | "lavender" | "mint" | "blue" | "peach"
): string {
  switch (color) {
    case "lavender":
      return "#D8C7ED";
    case "mint":
      return "#CDE5D5";
    case "blue":
      return "#C8DFEE";
    case "peach":
      return "#F2C9AA";
    case "yellow":
    default:
      return "#F4DD86";
  }
}
