import { readFile } from "node:fs/promises";
import { chromium } from "playwright";

const origin = "http://127.0.0.1:4173";
const pathname =
  "/bimbel-osn-imo-jismo-iso-ksn-di-kota/jakarta/jakarta-selatan/tebet/tebet-barat";
const snapshot = await readFile("prerender-preview/tebet-barat.html", "utf8");

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1365, height: 768 },
  serviceWorkers: "block",
});
const page = await context.newPage();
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

  await page.addInitScript(() => {
    window.__domAudit = {
      removed: 0,
      added: 0,
      rootReplaced: false,
    };

    document.addEventListener(
      "DOMContentLoaded",
      () => {
        const root = document.getElementById("root");
        if (!root) return;

        const firstChild = root.firstElementChild;
        const observer = new MutationObserver((mutations) => {
          for (const mutation of mutations) {
            if (mutation.type !== "childList") continue;
            window.__domAudit.removed += mutation.removedNodes.length;
            window.__domAudit.added += mutation.addedNodes.length;
          }
          if (firstChild && !root.contains(firstChild)) {
            window.__domAudit.rootReplaced = true;
          }
        });

        observer.observe(root, { childList: true, subtree: true });
      },
      { once: true },
    );
  });

  await page.goto(`${origin}${pathname}`, {
    waitUntil: "domcontentloaded",
    timeout: 60000,
  });

  await page.locator("h1").first().waitFor({
    state: "visible",
    timeout: 45000,
  });

  await page.waitForTimeout(3000);

  const audit = await page.evaluate(() => ({
    ...window.__domAudit,
    h1Count: document.querySelectorAll("h1").length,
    descriptionCount: document.querySelectorAll('meta[name="description"]')
      .length,
    canonicalCount: document.querySelectorAll('link[rel="canonical"]').length,
    rootLength: document.querySelector("#root")?.textContent.length ?? 0,
  }));

  const links = await page.locator('a[href^="/"]').count();
  const buttons = await page.locator("button").count();

  console.log("\n=== PRERENDER INTERACTION AUDIT ===");
  console.log(`DOM removed nodes: ${audit.removed}`);
  console.log(`DOM added nodes: ${audit.added}`);
  console.log(`Root first child replaced: ${audit.rootReplaced}`);
  console.log(`H1: ${audit.h1Count}`);
  console.log(`Meta descriptions: ${audit.descriptionCount}`);
  console.log(`Canonicals: ${audit.canonicalCount}`);
  console.log(`Root text length: ${audit.rootLength}`);
  console.log(`Internal links: ${links}`);
  console.log(`Buttons: ${buttons}`);
  console.log(`Runtime errors: ${errors.length}`);

  if (errors.length) console.log(errors.slice(0, 5));
} catch (error) {
  console.error("TEST FAILED:", error.message);
  process.exitCode = 1;
} finally {
  await browser.close();
}
