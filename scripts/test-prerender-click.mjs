import { readFile } from "node:fs/promises";
import { chromium } from "playwright";

const origin = "http://127.0.0.1:4173";
const pathname =
  "/bimbel-osn-imo-jismo-iso-ksn-di-kota/jakarta/jakarta-selatan/tebet/tebet-barat";
const snapshot = await readFile("prerender-preview/tebet-barat.html", "utf8");

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: 1365, height: 768 },
  serviceWorkers: "block",
});

const errors = [];
page.on("pageerror", (error) => errors.push(error.message));

try {
  await page.route(`${origin}${pathname}`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "text/html; charset=utf-8",
      body: snapshot,
    });
  });

  await page.goto(`${origin}${pathname}`, {
    waitUntil: "networkidle",
    timeout: 60000,
  });

  const sd = page.getByRole("button", {
    name: "Jenjang SD",
    exact: true,
  });
  const smp = page.getByRole("button", {
    name: "Jenjang SMP",
    exact: true,
  });

  await sd.waitFor({ state: "visible", timeout: 15000 });

  await sd.click();
  await page.waitForTimeout(400);

  const afterSD = await page.locator("body").innerText();

  await smp.click();
  await page.waitForTimeout(400);

  const afterSMP = await page.locator("body").innerText();

  const sdSelected = await sd.getAttribute("aria-pressed");
  const smpSelected = await smp.getAttribute("aria-pressed");

  const result = {
    sdTextLength: afterSD.length,
    smpTextLength: afterSMP.length,
    contentChanged: afterSD !== afterSMP,
    sdAriaPressed: sdSelected,
    smpAriaPressed: smpSelected,
    runtimeErrors: errors,
  };

  console.log("\n=== PRERENDER CLICK TEST ===");
  console.log(JSON.stringify(result, null, 2));

  if (!result.contentChanged || errors.length) {
    process.exitCode = 1;
  }
} catch (error) {
  console.error("TEST FAILED:", error.message);
  process.exitCode = 1;
} finally {
  await browser.close();
}
