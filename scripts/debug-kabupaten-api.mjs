import { chromium } from "playwright";

const ORIGIN = "http://127.0.0.1:4173";
const PREFIX = "/bimbel-osn-imo-jismo-iso-ksn-di-kota";
const CASES = [
  ["jakarta-selatan", "jakarta/jakarta-selatan"],
  ["luwu-utara", "makassar/luwu-utara"],
  ["luwu-timur", "makassar/luwu-timur"],
  ["bandung", "bandung/bandung"],
];

const browser = await chromium.launch({ headless: true });
const results = [];

try {
  for (const [name, slug] of CASES) {
    const page = await browser.newPage({
      serviceWorkers: "block",
    });

    const apiResponses = [];
    const runtimeErrors = [];

    page.on("response", async (response) => {
      if (!response.url().includes("/kabupatens/seo/slug/")) return;

      const entry = {
        url: response.url(),
        status: response.status(),
        schoolsCount: null,
        dataKeys: [],
        error: null,
      };

      try {
        const json = await response.json();
        entry.dataKeys = Object.keys(json.data ?? {});
        entry.schoolsCount = Array.isArray(json.data?.schools)
          ? json.data.schools.length
          : null;
      } catch (error) {
        entry.error = error.message;
      }

      apiResponses.push(entry);
    });

    page.on("requestfailed", (request) => {
      if (request.url().includes("/kabupatens/seo/slug/")) {
        apiResponses.push({
          url: request.url(),
          status: "REQUEST_FAILED",
          error: request.failure()?.errorText,
        });
      }
    });

    page.on("pageerror", (error) => {
      runtimeErrors.push(error.message);
    });

    try {
      await page.goto(`${ORIGIN}${PREFIX}/${slug}`, {
        waitUntil: "domcontentloaded",
        timeout: 60000,
      });

      await page.locator("main h1").waitFor({
        state: "visible",
        timeout: 45000,
      });

      await page.waitForTimeout(5000);

      const sectionVisible = await page
        .getByRole("heading", {
          name: /Daftar Sekolah Target Bimbel OSN/,
        })
        .count();

      results.push({
        name,
        slug,
        api: apiResponses,
        sectionVisible: sectionVisible > 0,
        runtimeErrors,
      });
    } catch (error) {
      results.push({
        name,
        slug,
        error: error.message,
        api: apiResponses,
      });
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}

console.log("\n=== KABUPATEN API DEBUG ===");

for (const result of results) {
  console.log(`\n=== ${result.name} ===`);
  console.log("URL:", result.slug);
  console.log("Section sekolah:", result.sectionVisible);
  console.log("Runtime errors:", result.runtimeErrors?.length ?? 0);
  console.table(result.api ?? []);
  if (result.error) console.log("Error:", result.error);
}
