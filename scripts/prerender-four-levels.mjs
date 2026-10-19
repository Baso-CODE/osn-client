import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";

const origin = "http://127.0.0.1:4173";
const prefix = "/bimbel-osn-imo-jismo-iso-ksn-di-kota";
const locations = [
  ["kota", "jakarta"],
  ["kabupaten", "jakarta/jakarta-selatan"],
  ["kecamatan", "jakarta/jakarta-selatan/tebet"],
  ["kelurahan", "jakarta/jakarta-selatan/tebet/tebet-barat"],
];

const browser = await chromium.launch({ headless: true });
const results = [];

try {
  for (const [level, slug] of locations) {
    const pathname = `${prefix}/${slug}`;
    const page = await browser.newPage({
      viewport: { width: 1365, height: 768 },
      serviceWorkers: "block",
    });

    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));

    try {
      const response = await page.goto(`${origin}${pathname}`, {
        waitUntil: "domcontentloaded",
        timeout: 60000,
      });

      if (!response?.ok()) {
        throw new Error(`HTTP ${response?.status() ?? "unknown"}`);
      }

      await page.locator("main h1").first().waitFor({
        state: "visible",
        timeout: 45000,
      });

      await page.waitForTimeout(2500);

      const metadata = await page.evaluate(() => {
        const head = document.head;
        const normalize = (selector) => {
          const nodes = [...head.querySelectorAll(selector)];
          if (nodes.length <= 1) return;
          const preferred =
            nodes.find((node) => node.hasAttribute("data-rh")) ??
            nodes[nodes.length - 1];
          nodes.forEach((node) => {
            if (node !== preferred) node.remove();
          });
        };

        [
          'meta[name="description"]',
          'link[rel="canonical"]',
          'meta[property="og:url"]',
          'meta[property="og:title"]',
          'meta[property="og:description"]',
          'meta[property="og:type"]',
        ].forEach(normalize);

        return {
          title: document.title,
          h1: document.querySelector("main h1")?.textContent.trim(),
          h1Count: document.querySelectorAll("h1").length,
          descriptions: head.querySelectorAll('meta[name="description"]')
            .length,
          canonicals: head.querySelectorAll('link[rel="canonical"]').length,
          canonical: head.querySelector('link[rel="canonical"]')?.href,
          textLength:
            document.querySelector("#root")?.textContent.trim().length ?? 0,
        };
      });

      const expectedCanonical = `https://olimpiade.edumatrix-indonesia.com${pathname}`;

      if (
        metadata.h1Count !== 1 ||
        metadata.descriptions !== 1 ||
        metadata.canonicals !== 1 ||
        metadata.canonical !== expectedCanonical ||
        !metadata.textLength ||
        errors.length
      ) {
        throw new Error(
          `Validasi gagal: ${JSON.stringify({
            metadata,
            errors: errors.slice(0, 3),
          })}`,
        );
      }

      const output = resolve(`prerender-preview/${level}/index.html`);
      await mkdir(resolve(`prerender-preview/${level}`), {
        recursive: true,
      });
      await writeFile(output, await page.content(), "utf8");

      results.push({
        level,
        status: "OK",
        h1: metadata.h1,
        bytes: Buffer.byteLength(await page.content()),
      });
    } catch (error) {
      results.push({
        level,
        status: "FAILED",
        error: error.message,
      });
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}

console.table(results);

if (results.some((result) => result.status !== "OK")) {
  process.exitCode = 1;
}
