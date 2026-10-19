import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";

const origin = "http://127.0.0.1:4173";
const pathname =
  "/bimbel-osn-imo-jismo-iso-ksn-di-kota/jakarta/jakarta-selatan/tebet/tebet-barat";
const output = resolve("prerender-preview/tebet-barat.html");

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: 1365, height: 768 },
  serviceWorkers: "block",
});

const errors = [];

page.on("pageerror", (error) => {
  errors.push(error.message);
});

try {
  const response = await page.goto(`${origin}${pathname}`, {
    waitUntil: "domcontentloaded",
    timeout: 60000,
  });

  if (!response || !response.ok()) {
    throw new Error(`HTTP ${response?.status() ?? "unknown"}`);
  }

  await page.locator("main h1").first().waitFor({
    state: "visible",
    timeout: 45000,
  });

  await page.waitForTimeout(2000);

  const result = await page.evaluate(() => {
    const headings = [...document.querySelectorAll("h1")].map((element) =>
      element.textContent.trim(),
    );

    const canonicals = [
      ...document.querySelectorAll('link[rel="canonical"]'),
    ].map((element) => element.href);

    const content = document.querySelector("#root");
    const schemaElements = [
      ...document.querySelectorAll('script[type="application/ld+json"]'),
    ];

    const schemas = schemaElements.map((element, index) => {
      try {
        const value = JSON.parse(element.textContent);
        return {
          index: index + 1,
          valid: true,
          type: value["@type"] ?? "@graph",
        };
      } catch (error) {
        return {
          index: index + 1,
          valid: false,
          error: error.message,
        };
      }
    });

    return {
      title: document.title,
      headings,
      canonicals,
      contentLength: content?.textContent.trim().length ?? 0,
      schemas,
    };
  });

  if (!result.headings.length || !result.contentLength) {
    throw new Error("Konten utama belum berhasil dirender");
  }

  const html = await page.content();

  await mkdir(resolve("prerender-preview"), {
    recursive: true,
  });

  await writeFile(output, html, "utf8");

  console.log("\n=== PRERENDER POC OSN ===");
  console.log(`HTTP: ${response.status()}`);
  console.log(`Title: ${result.title}`);
  console.log(`H1: ${result.headings.join(" | ")}`);
  console.log(`Canonical: ${result.canonicals.join(" | ")}`);
  console.log(`Panjang teks: ${result.contentLength}`);
  console.log(`JSON-LD: ${JSON.stringify(result.schemas)}`);
  console.log(`Runtime errors: ${errors.length}`);
  console.log(`Output: ${output}`);

  if (errors.length) {
    console.log("\n=== RUNTIME ERRORS ===");
    errors.slice(0, 10).forEach((error) => console.log(error));
  }
} catch (error) {
  console.error("PRERENDER FAILED:", error.message);
  process.exitCode = 1;
} finally {
  await browser.close();
}
