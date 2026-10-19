import { chromium } from "playwright";

const BASE = "http://127.0.0.1:4173";
const DOMAIN = "https://olimpiade.edumatrix-indonesia.com";
const PREFIX = "/bimbel-osn-imo-jismo-iso-ksn-di-kota";

const paths = [
  `${PREFIX}/jakarta`,
  `${PREFIX}/bandung`,
  `${PREFIX}/jakarta/jakarta-selatan`,
  `${PREFIX}/makassar/luwu-utara`,
  `${PREFIX}/palu/toli-toli`,
  `${PREFIX}/palu/tojo-una-una`,
];

const browser = await chromium.launch({ headless: true });
const results = [];

try {
  for (const pathname of paths) {
    for (const jsEnabled of [false, true]) {
      const context = await browser.newContext({
        javaScriptEnabled: jsEnabled,
        serviceWorkers: "block",
      });
      const page = await context.newPage();
      const errors = [];

      page.on("pageerror", (error) => errors.push(error.message));

      try {
        const response = await page.goto(`${BASE}${pathname}`, {
          waitUntil: "domcontentloaded",
          timeout: 60000,
        });

        if (jsEnabled) {
          await page.locator("main h1").first().waitFor({
            state: "visible",
            timeout: 45000,
          });
          await page.waitForTimeout(1500);
        }

        const data = await page.evaluate(() => ({
          h1Count: document.querySelectorAll("h1").length,
          h1: document.querySelector("main h1")?.textContent.trim() ?? "",
          canonical:
            document.querySelector('link[rel="canonical"]')?.href ?? "",
          canonicalCount: document.querySelectorAll('link[rel="canonical"]')
            .length,
          descriptionCount: document.querySelectorAll(
            'meta[name="description"]',
          ).length,
          textLength:
            document.querySelector("#root")?.innerText.trim().length ?? 0,
        }));

        const valid =
          response?.status() === 200 &&
          data.h1Count === 1 &&
          data.h1.length > 0 &&
          data.canonical === `${DOMAIN}${pathname}` &&
          data.canonicalCount === 1 &&
          data.descriptionCount === 1 &&
          data.textLength >= 1000 &&
          errors.length === 0;

        results.push({
          path: pathname.replace(`${PREFIX}/`, ""),
          mode: jsEnabled ? "JS ON" : "JS OFF",
          http: response?.status(),
          h1: data.h1Count,
          canonical: data.canonicalCount,
          textLength: data.textLength,
          errors: errors.length,
          status: valid ? "PASS" : "FAILED",
        });
      } catch (error) {
        results.push({
          path: pathname.replace(`${PREFIX}/`, ""),
          mode: jsEnabled ? "JS ON" : "JS OFF",
          status: "FAILED",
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

console.log("\n=== FINAL PRERENDER QA ===");
console.table(results);

const failed = results.filter((result) => result.status !== "PASS");

console.log("\nTotal:", results.length);
console.log("Passed:", results.length - failed.length);
console.log("Failed:", failed.length);

if (failed.length) process.exitCode = 1;
