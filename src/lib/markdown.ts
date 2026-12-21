import { marked, Renderer } from "marked";
import sanitizeHtml from "sanitize-html";
import { codeToHtml } from "shiki";
import { slugify } from "./utils";
import type { HeadingItem } from "./types";

const SANITIZE_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: sanitizeHtml.defaults.allowedTags.concat([
    "img",
    "h1",
    "h2",
    "h3",
    "h4",
    "pre",
    "code",
    "span",
    "figure",
    "figcaption",
    "table",
    "thead",
    "tbody",
    "tr",
    "th",
    "td",
    "details",
    "summary",
    "hr",
    "blockquote",
  ]),
  allowedAttributes: {
    ...sanitizeHtml.defaults.allowedAttributes,
    a: ["href", "name", "target", "rel", "class", "id"],
    img: ["src", "alt", "title", "width", "height", "loading", "class"],
    h2: ["id", "class"],
    h3: ["id", "class"],
    h4: ["id", "class"],
    pre: ["class", "style", "data-language", "tabindex"],
    code: ["class", "style", "data-language"],
    span: ["class", "style"],
    div: ["class", "data-code-wrapper", "data-language"],
    button: ["type", "class", "data-copy-code", "aria-label"],
    th: ["align", "scope"],
    td: ["align"],
  },
  allowedStyles: {
    "*": {
      color: [/^#[0-9a-fA-F]{3,8}$/, /^rgb\(/, /^var\(/],
      "background-color": [/^#[0-9a-fA-F]{3,8}$/, /^rgb\(/, /^var\(/],
      "font-style": [/^italic$/, /^normal$/],
      "font-weight": [/^[0-9]{3}$/, /^bold$/, /^normal$/],
      "text-decoration": [/^underline$/, /^none$/],
    },
  },
  allowedSchemes: ["http", "https", "mailto"],
  allowProtocolRelative: false,
};

function stripHtmlTags(value: string): string {
  return value.replace(/<[^>]*>/g, "").trim();
}

export async function renderMarkdown(markdown: string): Promise<{
  html: string;
  headings: HeadingItem[];
}> {
  const headings: HeadingItem[] = [];
  const usedIds = new Set<string>();
  const codeBlocks: Array<{ token: string; html: string }> = [];

  // Replace fenced code blocks with safe placeholders highlighted by Shiki
  const codeFenceRegex = /```([\w+-]*)\n([\s\S]*?)```/g;
  const matches = Array.from(markdown.matchAll(codeFenceRegex));
  let processed = markdown;

  for (let i = 0; i < matches.length; i++) {
    const match = matches[i];
    if (!match) continue;
    const rawLang = (match[1] || "text").toLowerCase();
    const code = (match[2] || "").replace(/\n$/, "");
    const token = `@@CODE_BLOCK_${i}@@`;

    let highlighted: string;
    try {
      highlighted = await codeToHtml(code, {
        lang: rawLang || "text",
        theme: "vesper",
      });
    } catch {
      highlighted = await codeToHtml(code, {
        lang: "text",
        theme: "vesper",
      });
    }

    const wrapped = `<div class="code-block-shell" data-language="${rawLang}">${highlighted}</div>`;
    codeBlocks.push({ token, html: wrapped });
    processed = processed.replace(match[0], `\n\n${token}\n\n`);
  }

  const renderer = new Renderer();
  renderer.heading = function ({ tokens, depth }) {
    const inner = this.parser.parseInline(tokens);
    const plain = stripHtmlTags(inner);
    let id = slugify(plain) || `section-${headings.length + 1}`;
    let counter = 2;
    while (usedIds.has(id)) {
      id = `${slugify(plain)}-${counter++}`;
    }
    usedIds.add(id);

    if (depth === 2 || depth === 3) {
      headings.push({ id, text: plain, level: depth });
    }
    return `<h${depth} id="${id}">${inner}</h${depth}>\n`;
  };

  renderer.link = function ({ href, title, tokens }) {
    const inner = this.parser.parseInline(tokens);
    const safeHref = href || "#";
    const isExternal = /^https?:\/\//i.test(safeHref);
    const titleAttr = title ? ` title="${title}"` : "";
    const externalAttrs = isExternal
      ? ' target="_blank" rel="noopener noreferrer"'
      : "";
    return `<a href="${safeHref}"${titleAttr}${externalAttrs}>${inner}</a>`;
  };

  const rawHtml = await marked.parse(processed, {
    renderer,
    gfm: true,
    breaks: false,
  });

  // Restore Shiki blocks before sanitizing
  let withCode = typeof rawHtml === "string" ? rawHtml : "";
  for (const block of codeBlocks) {
    withCode = withCode.replace(`<p>${block.token}</p>`, block.html);
    withCode = withCode.replace(block.token, block.html);
  }

  const clean = sanitizeHtml(withCode, {
    ...SANITIZE_OPTIONS,
    allowedTags: [...(SANITIZE_OPTIONS.allowedTags || []), "div"],
  });

  return { html: clean, headings };
}
