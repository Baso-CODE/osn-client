import { readFile, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const file = "prerender-preview/tebet-barat.html";
const html = await readFile(file, "utf8");

const browser = await chromium.launch();
const page = await browser.newPage({
  javaScriptEnabled: false,
});

try {
  await page.setContent(html);

  const result = await page.evaluate(() => {
    const head = document.head;

    const normalize = (selector, preferredSelector) => {
      const elements = [...head.querySelectorAll(selector)];
      if (elements.length <= 1) return;

      const preferred =
        head.querySelector(preferredSelector) ?? elements[elements.length - 1];

      for (const element of elements) {
        if (element !== preferred) element.remove();
      }
    };

    normalize(
      'meta[name="description"]',
      'meta[name="description"][data-rh="true"]',
    );

    normalize('link[rel="canonical"]', 'link[rel="canonical"][data-rh="true"]');

    normalize(
      'meta[property="og:url"]',
      'meta[property="og:url"][data-rh="true"]',
    );

    normalize(
      'meta[property="og:title"]',
      'meta[property="og:title"][data-rh="true"]',
    );

    normalize(
      'meta[property="og:description"]',
      'meta[property="og:description"][data-rh="true"]',
    );

    return {
      title: document.title,
      descriptions: head.querySelectorAll('meta[name="description"]').length,
      canonicals: head.querySelectorAll('link[rel="canonical"]').length,
      h1: document.querySelector("h1")?.textContent.trim(),
    };
  });

  const normalized = await page.content();
  await writeFile(file, normalized, "utf8");

  console.log("\n=== NORMALIZE PRERENDER ===");
  console.log(result);
  console.log(`Saved: ${file}`);
} finally {
  await browser.close();
}
