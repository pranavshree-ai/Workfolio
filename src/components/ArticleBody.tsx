"use client";

import { useEffect, useRef } from "react";

export function ArticleBody({ html }: { html: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const shells = root.querySelectorAll(".code-block-shell");
    shells.forEach((shell) => {
      if (shell.querySelector(".code-copy-btn")) return;
      const lang = shell.getAttribute("data-language") || "code";
      const header = document.createElement("div");
      header.className =
        "flex items-center justify-between rounded-t-xl border border-b-0 border-[#2e2e2a] bg-[#262622] px-4 py-2 text-[11px] font-mono text-[#c9c5ba]";

      const label = document.createElement("span");
      label.textContent = lang;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "code-copy-btn rounded border border-[#44443d] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#f4f1ea] hover:bg-[#3a3a33] transition-colors";
      btn.textContent = "Copy";
      btn.setAttribute("aria-label", `Copy ${lang} code snippet`);
      btn.onclick = async () => {
        const pre = shell.querySelector("pre");
        if (!pre) return;
        try {
          await navigator.clipboard.writeText(pre.textContent || "");
          btn.textContent = "Copied";
          setTimeout(() => {
            btn.textContent = "Copy";
          }, 1800);
        } catch {
          btn.textContent = "Error";
        }
      };

      header.appendChild(label);
      header.appendChild(btn);

      const pre = shell.querySelector("pre");
      if (pre) {
        pre.style.marginTop = "0";
        pre.style.borderTopLeftRadius = "0";
        pre.style.borderTopRightRadius = "0";
        shell.insertBefore(header, pre);
      }
    });
  }, [html]);

  return (
    <div
      ref={containerRef}
      className="prose-editorial"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
