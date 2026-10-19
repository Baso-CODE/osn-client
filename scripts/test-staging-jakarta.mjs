import { chromium } from "playwright";

const URL =
  "http://127.0.0.1:4174/bimbel-osn-imo-jismo-iso-ksn-di-kota/jakarta/";
const EXPECTED_CANONICAL =
  "https://olimpiade.edumatrix-indonesia.com/bimbel-osn-imo-jismo-iso-ksn-di-kota/jakarta";

const browser = await chromium.launch({ headless: true });
const results = [];

try {
  for (const jsEnabled of [false, true]) {
    const context = await browser.newContext({
      javaScriptEnabled: jsEnabled,
      serviceWorkers: "block",
      viewport: { width: 1365, height: 768 },
    });
    const page = await context.newPage();
    const errors = [];
    const failedAssets = [];

    page.on("pageerror", (error) => errors.push(error.message));
    page.on("requestfailed", (request) => {
      if (
        jsEnabled &&
        ["script", "stylesheet"].includes(request.resourceType())
      ) {
        failedAssets.push(request.url());
      }
    });

    try {
      const response = await page.goto(URL, {
        waitUntil: "domcontentloaded",
        timeout: 60000,
      });

      await page.locator("main h1").first().waitFor({
        state: "visible",
        timeout: 45000,
      });

      if (jsEnabled) await page.waitForTimeout(5000);

      const data = await page.evaluate(() => ({
        h1: document.querySelector("main h1")?.textContent.trim() ?? "",
        canonical: document.querySelector('link[rel="canonical"]')?.href ?? "",
        canonicalCount: document.querySelectorAll('link[rel="canonical"]')
          .length,
        descriptions: document.querySelectorAll('meta[name="description"]')
          .length,
        rootText:
          document.getElementById("root")?.textContent.trim().length ?? 0,
        schoolSection: document.body.innerText.includes(
          "Asal Sekolah Siswa Edumatrix",
        ),
        buttons: document.querySelectorAll("button").length,
      }));

      results.push({
        mode: jsEnabled ? "JS ON" : "JS OFF",
        http: response?.status(),
        h1: Boolean(data.h1),
        canonicalValid:
          data.canonical === EXPECTED_CANONICAL && data.canonicalCount === 1,
        descriptions: data.descriptions,
        rootText: data.rootText,
        schoolSection: data.schoolSection,
        buttons: data.buttons,
        errors: errors.length,
        failedAssets: failedAssets.length,
      });
    } catch (error) {
      results.push({
        mode: jsEnabled ? "JS ON" : "JS OFF",
        error: error.message,
      });
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}

console.log("\n=== STAGING JAKARTA TEST ===");
console.table(results);

const failed = results.some(
  (item) =>
    item.error ||
    item.http !== 200 ||
    !item.h1 ||
    !item.canonicalValid ||
    item.descriptions !== 1 ||
    !item.schoolSection ||
    item.rootText < 1000 ||
    item.errors > 0 ||
    item.failedAssets > 0,
);

if (failed) process.exitCode = 1;
