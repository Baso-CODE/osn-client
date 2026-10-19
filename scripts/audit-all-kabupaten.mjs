import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { chromium } from "playwright";

const DOMAIN = "https://olimpiade.edumatrix-indonesia.com";
const PREFIX = "/bimbel-osn-imo-jismo-iso-ksn-di-kota/";
const ROOT = resolve("prerender-preview");
const BATCHES = [
  [0, 19],
  [20, 69],
  [70, 119],
  [120, 169],
  [170, 219],
  [220, 269],
  [270, 319],
  [320, 369],
  [370, 399],
];

const xml = await readFile("public/sitemap.xml", "utf8");
const expected = new Set();

for (const match of xml.matchAll(/<loc>\s*([\s\S]*?)\s*<\/loc>/gi)) {
  try {
    const url = new URL(match[1].trim().replace(/&amp;/g, "&"));
    if (url.origin !== DOMAIN || !url.pathname.startsWith(PREFIX)) continue;
    const parts = url.pathname
      .slice(PREFIX.length)
      .replace(/\/$/, "")
      .split("/");
    if (parts.length !== 2) continue;
    if (!parts.every((part) => /^[a-z0-9-]+$/i.test(part))) continue;
    expected.add(parts.join("/"));
  } catch {
    continue;
  }
}

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ javaScriptEnabled: false });
const results = [];
const seen = new Set();

try {
  for (const [start, end] of BATCHES) {
    let dir = join(ROOT, `kabupaten-batch-${start}-${end}`);

    if (start === 0 && !existsSync(join(dir, "report.json"))) {
      dir = join(ROOT, "kabupaten-pilot");
    }

    const reportFile = join(dir, "report.json");

    if (!existsSync(reportFile)) {
      throw new Error(`Report tidak ditemukan: ${reportFile}`);
    }

    const report = JSON.parse(await readFile(reportFile, "utf8"));

    if (report.results.length !== end - start + 1) {
      throw new Error(`Jumlah halaman tidak sesuai: ${dir}`);
    }

    for (const item of report.results) {
      const issues = [];

      if (seen.has(item.slug)) issues.push("DUPLICATE_SLUG");
      seen.add(item.slug);

      if (!expected.has(item.slug)) issues.push("NOT_IN_SITEMAP");
      if (!["PASS", "OK"].includes(item.status))
        issues.push("PRERENDER_FAILED");

      const file = join(dir, ...item.slug.split("/"), "index.html");

      if (!existsSync(file)) {
        results.push({
          slug: item.slug,
          status: "FAILED",
          issues: ["FILE_MISSING"],
        });
        continue;
      }

      const html = await readFile(file, "utf8");
      await page.setContent(html, { waitUntil: "domcontentloaded" });

      const data = await page.evaluate(() => {
        const root = document.getElementById("root");
        let invalidJsonLd = 0;

        for (const script of document.querySelectorAll(
          'script[type="application/ld+json"]',
        )) {
          try {
            JSON.parse(script.textContent);
          } catch {
            invalidJsonLd++;
          }
        }

        return {
          title: document.title.trim(),
          h1: document.querySelector("main h1")?.textContent.trim() ?? "",
          h1Count: document.querySelectorAll("h1").length,
          canonical:
            document
              .querySelector('link[rel="canonical"]')
              ?.getAttribute("href") ?? "",
          canonicalCount: document.querySelectorAll('link[rel="canonical"]')
            .length,
          description:
            document
              .querySelector('meta[name="description"]')
              ?.getAttribute("content") ?? "",
          descriptionCount: document.querySelectorAll(
            'meta[name="description"]',
          ).length,
          textLength: root?.innerText?.trim().length ?? 0,
          invalidJsonLd,
        };
      });

      const canonical = `${DOMAIN}${PREFIX}${item.slug}`;
      const normalizeLocation = (value) =>
        String(value ?? "")
          .toLowerCase()
          .replace(/[-\s]+/g, " ")
          .trim();

      const location = normalizeLocation(item.slug.split("/")[1]);

      if (!data.title) issues.push("TITLE_MISSING");
      if (data.h1Count !== 1 || !data.h1) issues.push("H1_INVALID");
      if (!normalizeLocation(data.h1).includes(location)) {
        issues.push("H1_LOCATION_MISMATCH");
      }
      if (data.canonicalCount !== 1 || data.canonical !== canonical) {
        issues.push("CANONICAL_INVALID");
      }
      if (data.descriptionCount !== 1 || !data.description) {
        issues.push("DESCRIPTION_INVALID");
      }
      if (data.textLength < 1000) issues.push("CONTENT_TOO_SHORT");
      if (data.invalidJsonLd) issues.push("INVALID_JSONLD");

      results.push({
        slug: item.slug,
        status: issues.length ? "FAILED" : "PASS",
        issues,
        title: data.title,
        description: data.description,
        textLength: data.textLength,
      });
    }

    console.log(`Batch ${start}-${end}: selesai`);
  }
} finally {
  await page.close();
  await browser.close();
}

const missing = [...expected].filter((slug) => !seen.has(slug));
const failed = results.filter((item) => item.status === "FAILED");

const summary = {
  sitemapKabupaten: expected.size,
  audited: results.length,
  passed: results.length - failed.length,
  failed: failed.length,
  missing: missing.length,
  duplicateTitles: 0,
  duplicateDescriptions: 0,
};

for (const [field, counter] of [
  ["title", "duplicateTitles"],
  ["description", "duplicateDescriptions"],
]) {
  const values = new Set();

  for (const result of results.filter((item) => item.status === "PASS")) {
    if (values.has(result[field])) summary[counter]++;
    values.add(result[field]);
  }
}

await writeFile(
  join(ROOT, "kabupaten-final-audit.json"),
  JSON.stringify({ summary, missing, failed, results }, null, 2),
);

console.log("\n=== FINAL AUDIT 400 KABUPATEN ===");
console.table(summary);

console.log("\n=== FAILED ===");
console.table(
  failed.map(({ slug, issues }) => ({
    slug,
    issues: issues.join(", "),
  })),
);

console.log("\n=== MISSING ===");
console.table(missing);

if (
  expected.size !== 400 ||
  results.length !== 400 ||
  failed.length ||
  missing.length ||
  summary.duplicateTitles ||
  summary.duplicateDescriptions
) {
  process.exitCode = 1;
}
