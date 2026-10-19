import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";

const ORIGIN = "http://127.0.0.1:4173";
const PREFIX = "/bimbel-osn-imo-jismo-iso-ksn-di-kota/";
const CASES = [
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

const browser = await chromium.launch({ headless: true });
const results = [];

try {
  for (const [level, slug, filename] of CASES) {
    const pathname = `${PREFIX}${slug}`;
    const original = await readFile(resolve(filename), "utf8");
    const marker = "<!--PRERENDER_TEST_MARKER-->";

    if (!/<div\s+id=["']root["'][^>]*>/i.test(original)) {
      throw new Error(`Root tidak ditemukan: ${filename}`);
    }

    const html = original.replace(
      /(<div\s+id=["']root["'][^>]*>)/i,
      `$1${marker}`,
    );

    for (const jsEnabled of [false, true]) {
      const context = await browser.newContext({
        javaScriptEnabled: jsEnabled,
        serviceWorkers: "block",
        viewport: { width: 1365, height: 768 },
      });

      const page = await context.newPage();
      const runtimeErrors = [];
      const failedScripts = [];

      page.on("pageerror", (error) => runtimeErrors.push(error.message));
      page.on("requestfailed", (request) => {
        if (request.resourceType() === "script") {
          failedScripts.push(request.url());
        }
      });

      await page.route(`**${pathname}`, async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "text/html; charset=utf-8",
          body: html,
        });
      });

      try {
        const response = await page.goto(`${ORIGIN}${pathname}`, {
          waitUntil: "domcontentloaded",
          timeout: 60000,
        });

        if (!response?.ok()) {
          throw new Error(`HTTP ${response?.status()}`);
        }

        const before = await page.evaluate(() => ({
          h1: document.querySelector("main h1")?.textContent.trim() ?? "",
          rootLength: document.querySelector("#root")?.textContent.length ?? 0,
        }));

        if (jsEnabled) {
          await page.waitForTimeout(5000);
          await page.locator("main h1").first().waitFor({
            state: "visible",
            timeout: 30000,
          });
        }

        const after = await page.evaluate(() => {
          const root = document.querySelector("#root");
          return {
            h1: document.querySelector("main h1")?.textContent.trim() ?? "",
            rootLength: root?.textContent.length ?? 0,
            markerSurvived: [...(root?.childNodes ?? [])].some(
              (node) =>
                node.nodeType === Node.COMMENT_NODE &&
                node.textContent === "PRERENDER_TEST_MARKER",
            ),
            canonicalCount: document.querySelectorAll('link[rel="canonical"]')
              .length,
            descriptionCount: document.querySelectorAll(
              'meta[name="description"]',
            ).length,
          };
        });

        results.push({
          level,
          mode: jsEnabled ? "JS ON" : "JS OFF",
          h1Before: Boolean(before.h1),
          h1After: Boolean(after.h1),
          markerSurvived: after.markerSurvived,
          rootLength: after.rootLength,
          canonicalCount: after.canonicalCount,
          descriptionCount: after.descriptionCount,
          failedScripts: failedScripts.length,
          runtimeErrors: runtimeErrors.length,
        });
      } catch (error) {
        results.push({
          level,
          mode: jsEnabled ? "JS ON" : "JS OFF",
          error: error.message,
        });
      } finally {
        await context.close();
      }
    }
  }
} finally {
  await browser.close();
}

console.log("\n=== REACT PRERENDER TEST ===");
console.table(results);

const failed = results.some(
  (item) =>
    item.error ||
    !item.h1After ||
    item.canonicalCount !== 1 ||
    item.descriptionCount !== 1 ||
    item.failedScripts > 0 ||
    item.runtimeErrors > 0 ||
    (item.mode === "JS OFF" && !item.markerSurvived),
);

if (failed) process.exitCode = 1;
