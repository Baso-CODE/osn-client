import { readFile } from "node:fs/promises";
import { chromium } from "playwright";

const origin = "http://127.0.0.1:4173";
const prefix = "/bimbel-osn-imo-jismo-iso-ksn-di-kota/";
const cases = [
  ["kota", "jakarta", "prerender-preview/batch/jakarta/index.html"],
  [
    "kabupaten",
    "jakarta/jakarta-selatan",
    "prerender-preview/kabupaten/index.html",
  ],
  [
    "kecamatan",
    "jakarta/jakarta-selatan/tebet",
    "prerender-preview/kecamatan/index.html",
  ],
  [
    "kelurahan",
    "jakarta/jakarta-selatan/tebet/tebet-barat",
    "prerender-preview/kelurahan/index.html",
  ],
];

const browser = await chromium.launch();
const results = [];

try {
  for (const [level, slug, filename] of cases) {
    const html = await readFile(filename, "utf8");
    const context = await browser.newContext({ serviceWorkers: "block" });
    const page = await context.newPage();
    const errors = [];

    await page.addInitScript(() => {
      window.__prerenderMonitor = {
        rootEmptyEvents: 0,
        rootRemovedEvents: 0,
        started: false,
      };

      const observe = () => {
        const root = document.getElementById("root");
        if (!root || window.__prerenderMonitor.started) return;

        window.__prerenderMonitor.started = true;
        const observer = new MutationObserver(() => {
          const current = document.getElementById("root");
          if (!current) {
            window.__prerenderMonitor.rootRemovedEvents++;
          } else if (!current.textContent.trim()) {
            window.__prerenderMonitor.rootEmptyEvents++;
          }
        });

        observer.observe(document.documentElement, {
          childList: true,
          subtree: true,
          characterData: true,
        });
      };

      new MutationObserver(observe).observe(document, {
        childList: true,
        subtree: true,
      });
      observe();
    });

    page.on("pageerror", (error) => errors.push(error.message));

    await page.route(`**${prefix}${slug}`, (route) =>
      route.fulfill({
        status: 200,
        contentType: "text/html; charset=utf-8",
        body: html,
      }),
    );

    try {
      await page.goto(`${origin}${prefix}${slug}`, {
        waitUntil: "domcontentloaded",
        timeout: 60000,
      });

      await page.locator("main h1").first().waitFor({
        state: "visible",
        timeout: 45000,
      });

      await page.waitForTimeout(5000);

      const result = await page.evaluate(() => ({
        ...window.__prerenderMonitor,
        h1: document.querySelector("main h1")?.textContent.trim() ?? "",
        textLength:
          document.getElementById("root")?.textContent.trim().length ?? 0,
        schoolSection:
          document.body.innerText.includes("Asal Sekolah Siswa Edumatrix") ||
          document.body.innerText.includes("Daftar Sekolah Target Bimbel OSN"),
        canonicalCount: document.querySelectorAll('link[rel="canonical"]')
          .length,
      }));

      results.push({
        level,
        rootEmptyEvents: result.rootEmptyEvents,
        rootRemovedEvents: result.rootRemovedEvents,
        h1: Boolean(result.h1),
        schoolSection: result.schoolSection,
        textLength: result.textLength,
        canonicalCount: result.canonicalCount,
        runtimeErrors: errors.length,
      });
    } catch (error) {
      results.push({ level, error: error.message });
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}

console.log("\n=== DOM STABILITY TEST ===");
console.table(results);

if (
  results.some(
    (r) => r.error || !r.h1 || r.runtimeErrors || r.canonicalCount !== 1,
  )
) {
  process.exitCode = 1;
}
