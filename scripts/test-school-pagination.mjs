import { chromium } from "playwright";

const url =
  "http://127.0.0.1:4173/bimbel-osn-imo-jismo-iso-ksn-di-kota/jakarta/jakarta-selatan";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: 1365, height: 768 },
});

const errors = [];
page.on("pageerror", (error) => errors.push(error.message));

try {
  const response = await page.goto(url, {
    waitUntil: "domcontentloaded",
    timeout: 60000,
  });

  const section = page
    .locator("section")
    .filter({
      has: page.getByRole("heading", {
        name: /Daftar Sekolah Target Bimbel OSN/,
      }),
    })
    .first();

  await section.waitFor({ state: "visible", timeout: 45000 });

  const tabs = section.getByRole("button", { name: /^Tingkat / });
  await tabs.first().waitFor({ state: "visible" });

  const tabNames = await tabs.allTextContents();
  const results = [];

  for (const tabName of tabNames) {
    await section
      .getByRole("button", {
        name: tabName.trim(),
        exact: true,
      })
      .click();

    const cards = section.locator(".custom-scrollbar h3");
    const initial = await cards.count();
    const more = section.getByRole("button", {
      name: /Sekolah Berikutnya/,
    });

    let afterLoadMore = initial;
    let loadMoreWorked = null;

    if (await more.count()) {
      await more.click();
      await page.waitForTimeout(200);
      afterLoadMore = await cards.count();
      loadMoreWorked = afterLoadMore > initial;
    }

    results.push({
      jenjang: tabName.trim(),
      initial,
      afterLoadMore,
      loadMoreWorked,
      initialLimitValid: initial <= 24,
    });
  }

  console.log("\n=== SCHOOL PAGINATION TEST ===");
  console.table(results);
  console.log(`Runtime errors: ${errors.length}`);

  const failed = results.some(
    (item) => !item.initialLimitValid || item.loadMoreWorked === false,
  );

  if (failed || errors.length) {
    process.exitCode = 1;
  }
} catch (error) {
  console.error("TEST FAILED:", error.message);
  process.exitCode = 1;
} finally {
  await browser.close();
}
