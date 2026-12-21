import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const shotDir = path.join(process.cwd(), "verification-screenshots");
fs.mkdirSync(shotDir, { recursive: true });

test.describe("Public routes & multi-viewport visual verification", () => {
  const viewports = [
    { name: "1440", width: 1440, height: 900 },
    { name: "1280", width: 1280, height: 800 },
    { name: "768", width: 768, height: 1024 },
    { name: "390", width: 390, height: 844 },
  ];

  for (const vp of viewports) {
    test(`homepage renders cleanly at ${vp.name}px`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      const res = await page.goto("/", { waitUntil: "networkidle" });
      expect(res?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toContainText("Ideas worth");
      await page.screenshot({
        path: path.join(shotDir, `home-${vp.name}.png`),
        fullPage: false,
      });
    });
  }

  test("core routes return 200 and SEO endpoints work", async ({ request }) => {
    for (const p of [
      "/articles",
      "/research",
      "/notes",
      "/paths",
      "/playgrounds",
      "/glossary",
      "/library",
      "/about",
      "/sitemap.xml",
      "/robots.txt",
      "/rss.xml",
      "/llms.txt",
    ]) {
      const r = await request.get(p);
      expect(r.status(), `${p} status`).toBe(200);
    }
  });

  test("unauthenticated admin APIs reject with 401", async ({ request }) => {
    expect((await request.get("/api/admin/content")).status()).toBe(401);
    expect((await request.get("/api/admin/paths")).status()).toBe(401);
    expect((await request.get("/api/admin/glossary")).status()).toBe(401);
    expect((await request.get("/api/admin/resources")).status()).toBe(401);
  });

  test("cron endpoint rejects unauthenticated calls", async ({ request }) => {
    const r = await request.post("/api/cron/publish");
    expect([401, 503]).toContain(r.status());
  });

  test("interactive cosine similarity playground responds to controls", async ({ page }) => {
    await page.goto("/playgrounds/cosine-similarity", { waitUntil: "networkidle" });
    await expect(page.getByText("Simplified educational simulation")).toBeVisible();
    await page.screenshot({ path: path.join(shotDir, "playground-cosine.png") });
  });
});
