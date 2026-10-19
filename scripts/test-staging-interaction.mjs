import { chromium } from "playwright";

const URL =
  "http://127.0.0.1:4174/bimbel-osn-imo-jismo-iso-ksn-di-kota/jakarta/";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: 1365, height: 768 },
  serviceWorkers: "block",
});

const errors = [];
page.on("pageerror", (error) => errors.push(error.message));

try {
  const response = await page.goto(URL, {
    waitUntil: "domcontentloaded",
    timeout: 60000,
  });

  await page.locator("main h1").first().waitFor({
    state: "visible",
    timeout: 30000,
  });

  await page.waitForTimeout(3000);

  const section = page
    .locator("section")
    .filter({
      has: page.getByRole("heading", {
        name: "Asal Sekolah Siswa Edumatrix",
      }),
    })
    .first();

  await section.waitFor({ state: "visible" });

  const countSchools = () => section.locator(".grid > div").count();

  const before = await countSchools();

  const loadMore = section.getByRole("button", {
    name: /Lihat.*Sekolah/i,
  });

  if (!(await loadMore.count())) {
    throw new Error("Tombol Load More tidak ditemukan.");
  }

  await loadMore.click();

  const after = await countSchools();

  const result = {
    http: response?.status(),
    schoolsBefore: before,
    schoolsAfter: after,
    loadMoreWorked: after > before,
    h1Count: await page.locator("h1").count(),
    canonicalCount: await page.locator('link[rel="canonical"]').count(),
    runtimeErrors: errors.length,
  };

  console.log("\n=== STAGING INTERACTION TEST ===");
  console.table([result]);

  if (
    result.http !== 200 ||
    !result.loadMoreWorked ||
    result.h1Count !== 1 ||
    result.canonicalCount !== 1 ||
    result.runtimeErrors > 0
  ) {
    process.exitCode = 1;
  }
} catch (error) {
  console.error("TEST FAILED:", error.message);
  process.exitCode = 1;
} finally {
  await browser.close();
}
