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
    failedScripts.push({
      url: request.url(),
      error: request.failure()?.errorText,
    });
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

  await page.goto(`${origin}${pathname}`, {
    waitUntil: "domcontentloaded",
    timeout: 60000,
  });

  await page.locator("h1").first().waitFor({
    state: "visible",
    timeout: 45000,
  });

  const before = await page.evaluate(() => {
    const root = document.getElementById("root");
    const firstChild = root?.firstElementChild;

    if (firstChild) firstChild.dataset.prerenderProbe = "original";

    return {
      scriptCount: document.querySelectorAll('script[type="module"]').length,
      originalNodeMarked: Boolean(firstChild),
    };
  });

  await page.waitForTimeout(5000);

  const after = await page.evaluate(() => {
    const root = document.getElementById("root");
    const firstChild = root?.firstElementChild;

    return {
      markerSurvived: firstChild?.dataset.prerenderProbe === "original",
      h1Count: document.querySelectorAll("h1").length,
      canonicalCount: document.querySelectorAll('link[rel="canonical"]').length,
      descriptionCount: document.querySelectorAll('meta[name="description"]')
        .length,
      rootTextLength: root?.textContent.trim().length ?? 0,
    };
  });

  const buttons = page.locator("button");
  const links = page.locator('a[href^="/"]');

  console.log("\n=== PRERENDER FUNCTIONAL TEST ===");
  console.log(`Module scripts: ${before.scriptCount}`);
  console.log(`Original DOM marked: ${before.originalNodeMarked}`);
  console.log(`Original marker survived: ${after.markerSurvived}`);
  console.log(`H1: ${after.h1Count}`);
  console.log(`Canonical: ${after.canonicalCount}`);
  console.log(`Meta descriptions: ${after.descriptionCount}`);
  console.log(`Root text length: ${after.rootTextLength}`);
  console.log(`Buttons: ${await buttons.count()}`);
  console.log(`Internal links: ${await links.count()}`);
  console.log(`Failed script requests: ${failedScripts.length}`);
  console.log(`Runtime errors: ${errors.length}`);

  if (failedScripts.length) {
    console.log("Script failures:", failedScripts.slice(0, 5));
  }

  if (errors.length) {
    console.log("Runtime errors:", errors.slice(0, 5));
  }
} catch (error) {
  console.error("TEST FAILED:", error.message);
  process.exitCode = 1;
} finally {
  await browser.close();
}
