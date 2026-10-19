import { readFile } from "node:fs/promises";
import { chromium } from "playwright";

const origin = "http://127.0.0.1:4173";
const pathname =
  "/bimbel-osn-imo-jismo-iso-ksn-di-kota/jakarta/jakarta-selatan/tebet/tebet-barat";
const snapshot = await readFile("prerender-preview/tebet-barat.html", "utf8");
const browser = await chromium.launch({ headless: true });

const check = async (javascriptEnabled) => {
  const context = await browser.newContext({
    javaScriptEnabled: javascriptEnabled,
    viewport: { width: 1365, height: 768 },
    serviceWorkers: "block",
  });

  const page = await context.newPage();
  const errors = [];

  page.on("pageerror", (error) => errors.push(error.message));

  await page.route(`${origin}${pathname}`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "text/html; charset=utf-8",
      body: snapshot,
    });
  });

  try {
    const response = await page.goto(`${origin}${pathname}`, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });

    if (javascriptEnabled) {
      await page.waitForTimeout(3000);
    }

    const result = await page.evaluate(() => {
      const root = document.querySelector("#root");
      const h1 = [...document.querySelectorAll("h1")];
      const canonical = [...document.querySelectorAll('link[rel="canonical"]')];

      return {
        title: document.title,
        h1Count: h1.length,
        h1Text: h1[0]?.textContent.trim() ?? "",
        canonicalCount: canonical.length,
        descriptionCount: document.querySelectorAll('meta[name="description"]')
          .length,
        rootTextLength: root?.textContent.trim().length ?? 0,
        rootChildren: root?.children.length ?? 0,
      };
    });

    console.log(
      `\n=== JAVASCRIPT ${javascriptEnabled ? "AKTIF" : "NONAKTIF"} ===`,
    );
    console.log(`HTTP: ${response?.status()}`);
    console.log(`Title: ${result.title}`);
    console.log(`H1: ${result.h1Count}`);
    console.log(`H1 text: ${result.h1Text}`);
    console.log(`Canonical: ${result.canonicalCount}`);
    console.log(`Meta descriptions: ${result.descriptionCount}`);
    console.log(`Root text length: ${result.rootTextLength}`);
    console.log(`Root children: ${result.rootChildren}`);
    console.log(`Runtime errors: ${errors.length}`);

    if (errors.length) {
      console.log(errors.slice(0, 5));
    }

    return result;
  } finally {
    await context.close();
  }
};

try {
  const withoutJS = await check(false);
  const withJS = await check(true);

  console.log("\n=== HASIL PERBANDINGAN ===");
  console.log(`H1 nonaktif: ${withoutJS.h1Count}`);
  console.log(`H1 aktif: ${withJS.h1Count}`);
  console.log(
    `Konten tetap ada: ${withoutJS.rootTextLength > 0 && withJS.rootTextLength > 0}`,
  );
  console.log(`Heading sama: ${withoutJS.h1Text === withJS.h1Text}`);
  console.log(
    `Canonical tunggal: ${withoutJS.canonicalCount === 1 && withJS.canonicalCount === 1}`,
  );
} catch (error) {
  console.error("TEST FAILED:", error.message);
  process.exitCode = 1;
} finally {
  await browser.close();
}
