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
const failedScripts = [];

page.on("pageerror", (error) => errors.push(error.message));
page.on("requestfailed", (request) => {
  if (request.resourceType() === "script") {
    failedScripts.push(request.url());
  }
});

try {
  await page.route(`${origin}${pathname}`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "text/html; charset=utf-8",
      body: snapshot,
    });
  });

  await page.route("**/assets/*.js", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    await route.continue();
  });

  await page.goto(`${origin}${pathname}`, {
    waitUntil: "domcontentloaded",
    timeout: 60000,
  });

  const before = await page.evaluate(() => {
    const root = document.getElementById("root");
    const first = root?.firstElementChild;

    if (first) first.setAttribute("data-prerender-original", "yes");

    return {
      h1: document.querySelector("h1")?.textContent.trim(),
      rootLength: root?.textContent.trim().length ?? 0,
    };
  });

  await page.waitForTimeout(5000);

  const after = await page.evaluate(() => ({
    originalNodeSurvived: Boolean(
      document.querySelector('#root > [data-prerender-original="yes"]'),
    ),
    h1: document.querySelector("h1")?.textContent.trim(),
    descriptions: document.querySelectorAll('meta[name="description"]').length,
    canonicals: document.querySelectorAll('link[rel="canonical"]').length,
  }));

  const sd = page.getByRole("button", {
    name: "Jenjang SD",
    exact: true,
  });
  const smp = page.getByRole("button", {
    name: "Jenjang SMP",
    exact: true,
  });

  await sd.click();
  const sdText = await page.locator("body").innerText();

  await smp.click();
  const smpText = await page.locator("body").innerText();

  console.log("\n=== FINAL PRERENDER TEST ===");
  console.log(`Original DOM survived: ${after.originalNodeSurvived}`);
  console.log(`H1 before: ${before.h1}`);
  console.log(`H1 after: ${after.h1}`);
  console.log(`Meta descriptions: ${after.descriptions}`);
  console.log(`Canonicals: ${after.canonicals}`);
  console.log(`Interaction changed content: ${sdText !== smpText}`);
  console.log(`Failed scripts: ${failedScripts.length}`);
  console.log(`Runtime errors: ${errors.length}`);

  if (errors.length) console.log(errors);
  if (failedScripts.length) console.log(failedScripts.slice(0, 5));

  if (failedScripts.length || errors.length || sdText === smpText) {
    process.exitCode = 1;
  }
} catch (error) {
  console.error("TEST FAILED:", error.message);
  process.exitCode = 1;
} finally {
  await browser.close();
}
