import { chromium } from "playwright";

const ORIGIN = "http://127.0.0.1:4174";
const PREFIX = "/bimbel-osn-imo-jismo-iso-ksn-di-kota";
const cases = [
  ["kota", "/jakarta"],
  ["kabupaten", "/jakarta/jakarta-selatan"],
  ["kecamatan", "/jakarta/jakarta-selatan/tebet"],
  ["kelurahan", "/jakarta/jakarta-selatan/tebet/tebet-barat"],
];

const browser = await chromium.launch({ headless: true });
const results = [];

try {
  for (const [level, path] of cases) {
    for (const jsEnabled of [false, true]) {
      const context = await browser.newContext({
        javaScriptEnabled: jsEnabled,
        serviceWorkers: "block",
      });
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));

      try {
        const response = await page.goto(`${ORIGIN}${PREFIX}${path}`, {
          waitUntil: "domcontentloaded",
          timeout: 60000,
        });

        if (jsEnabled) {
          await page.locator("main h1").first().waitFor({
            state: "visible",
            timeout: 30000,
          });
          await page.waitForTimeout(1500);
        }

        const data = await page.evaluate(() => ({
          h1: document.querySelector("main h1")?.textContent.trim() ?? "",
          canonical:
            document.querySelector('link[rel="canonical"]')?.href ?? "",
          descriptions: document.querySelectorAll('meta[name="description"]')
            .length,
          rootText:
            document.getElementById("root")?.textContent.trim().length ?? 0,
        }));

        results.push({
          level,
          mode: jsEnabled ? "JS ON" : "JS OFF",
          http: response?.status(),
          h1: Boolean(data.h1),
          rootText: data.rootText,
          descriptions: data.descriptions,
          canonicalValid:
            data.canonical ===
            `https://olimpiade.edumatrix-indonesia.com${PREFIX}${path}`,
          runtimeErrors: errors.length,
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

console.log("\n=== PRERENDER STAGING TEST ===");
console.table(results);

const failed = results.some(
  (r) =>
    r.error ||
    r.http !== 200 ||
    !r.h1 ||
    !r.canonicalValid ||
    r.descriptions !== 1 ||
    r.runtimeErrors > 0,
);

if (failed) process.exitCode = 1;
