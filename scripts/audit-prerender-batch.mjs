import { readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { chromium } from "playwright";

const DOMAIN = "https://olimpiade.edumatrix-indonesia.com";
const PREFIX = "/bimbel-osn-imo-jismo-iso-ksn-di-kota/";
const BASE_DIR = resolve("prerender-preview/batch");
const report = JSON.parse(
  await readFile(join(BASE_DIR, "report.json"), "utf8"),
);

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ javaScriptEnabled: false });
const results = [];

try {
  for (const item of report.results) {
    if (item.status !== "OK") continue;

    const filename = join(BASE_DIR, item.city, "index.html");
    const html = await readFile(filename, "utf8");

    await page.setContent(html, { waitUntil: "domcontentloaded" });

    const data = await page.evaluate(() => {
      const root = document.getElementById("root");
      const scripts = [
        ...document.querySelectorAll('script[type="application/ld+json"]'),
      ];

      let invalidJsonLd = 0;
      for (const script of scripts) {
        try {
          JSON.parse(script.textContent);
        } catch {
          invalidJsonLd++;
        }
      }

      const text = root?.innerText?.trim() ?? "";
      const headings = [...document.querySelectorAll("main h1")];

      return {
        title: document.title.trim(),
        h1: headings[0]?.textContent.trim() ?? "",
        h1Count: document.querySelectorAll("h1").length,
        canonical:
          document
            .querySelector('link[rel="canonical"]')
            ?.getAttribute("href") ?? "",
        canonicalCount: document.querySelectorAll('link[rel="canonical"]')
          .length,
        descriptionCount: document.querySelectorAll('meta[name="description"]')
          .length,
        description:
          document
            .querySelector('meta[name="description"]')
            ?.getAttribute("content")
            ?.trim() ?? "",
        textLength: text.length,
        rootElements: root?.querySelectorAll("*").length ?? 0,
        images: root?.querySelectorAll("img").length ?? 0,
        schoolsSection: text.includes("Asal Sekolah Siswa Edumatrix"),
        possibleLoading:
          /\b(loading\.{2,}|memuat data\.{2,}|sedang memuat\.{2,})/i.test(text),
        invalidJsonLd,
      };
    });

    const expected = `${DOMAIN}${PREFIX}${item.city}`;
    const issues = [];

    if (data.h1Count !== 1 || !data.h1) issues.push("H1_INVALID");
    if (data.canonicalCount !== 1) issues.push("CANONICAL_COUNT");
    if (data.canonical !== expected) issues.push("CANONICAL_MISMATCH");
    if (data.descriptionCount !== 1 || !data.description) {
      issues.push("DESCRIPTION_INVALID");
    }
    if (data.invalidJsonLd) issues.push("INVALID_JSONLD");
    if (data.textLength < 1000) issues.push("CONTENT_TOO_SHORT");
    if (data.rootElements < 100) issues.push("DOM_TOO_SMALL");

    const warnings = [];
    if (data.possibleLoading) warnings.push("POSSIBLE_LOADING");
    if (!data.schoolsSection) warnings.push("SCHOOL_SECTION_MISSING");

    results.push({
      city: item.city,
      status: issues.length ? "FAILED" : "PASS",
      issues,
      warnings,
      title: data.title,
      h1: data.h1,
      description: data.description,
      textLength: data.textLength,
      rootElements: data.rootElements,
      htmlKiB: +(Buffer.byteLength(html) / 1024).toFixed(1),
    });
  }
} finally {
  await page.close();
  await browser.close();
}

const titles = new Map();
const descriptions = new Map();

for (const item of results) {
  for (const [value, map, code] of [
    [item.title, titles, "DUPLICATE_TITLE"],
    [item.description, descriptions, "DUPLICATE_DESCRIPTION"],
  ]) {
    if (map.has(value)) {
      item.warnings.push(`${code}:${map.get(value)}`);
    } else {
      map.set(value, item.city);
    }
  }
}

const failed = results.filter((item) => item.status === "FAILED");
const withWarnings = results.filter((item) => item.warnings.length);

const summary = {
  total: results.length,
  passed: results.length - failed.length,
  failed: failed.length,
  withWarnings: withWarnings.length,
};

console.log("\n=== AUDIT PRERENDER 39 KOTA ===");
console.table(summary);

console.log("\n=== FAILED ===");
console.table(
  failed.map(({ city, issues }) => ({
    city,
    issues: issues.join(", "),
  })),
);

console.log("\n=== WARNINGS ===");
console.table(
  withWarnings.map(({ city, warnings }) => ({
    city,
    warnings: warnings.join(", "),
  })),
);

await writeFile(
  join(BASE_DIR, "audit-report.json"),
  JSON.stringify({ summary, results }, null, 2),
  "utf8",
);

console.log("\nReport: prerender-preview/batch/audit-report.json");

if (report.total !== 39 || results.length !== report.total || failed.length) {
  process.exitCode = 1;
}
