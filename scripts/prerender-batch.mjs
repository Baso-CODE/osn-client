import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { chromium } from "playwright";

const ORIGIN = "http://127.0.0.1:4173";
const DOMAIN = "https://olimpiade.edumatrix-indonesia.com";
const PREFIX = "/bimbel-osn-imo-jismo-iso-ksn-di-kota/";
const OUTPUT_DIR = resolve("prerender-preview/batch");
const CONCURRENCY = 2;
const TIMEOUT = 60000;

const xml = await readFile("public/sitemap.xml", "utf8");
const locs = [...xml.matchAll(/<loc>\s*([\s\S]*?)\s*<\/loc>/gi)];

const paths = [
  ...new Set(
    locs
      .map((match) => {
        try {
          const raw = match[1].trim().replace(/&amp;/g, "&");
          const url = new URL(raw);
          if (url.origin !== DOMAIN || url.search || url.hash) return null;
          if (!url.pathname.startsWith(PREFIX)) return null;
          const segments = url.pathname
            .slice(PREFIX.length)
            .replace(/\/$/, "")
            .split("/");
          if (segments.length !== 1 || !/^[a-z0-9-]+$/i.test(segments[0]))
            return null;
          return `${PREFIX}${segments[0]}`;
        } catch {
          return null;
        }
      })
      .filter(Boolean),
  ),
];

const normalizeMetadata = () => {
  const head = document.head;
  const selectors = [
    'meta[name="description"]',
    'link[rel="canonical"]',
    'meta[property="og:url"]',
    'meta[property="og:title"]',
    'meta[property="og:description"]',
    'meta[property="og:type"]',
    'meta[name="twitter:title"]',
    'meta[name="twitter:description"]',
  ];

  for (const selector of selectors) {
    const nodes = [...head.querySelectorAll(selector)];
    if (nodes.length <= 1) continue;
    const preferred =
      nodes.find((node) => node.hasAttribute("data-rh")) ?? nodes.at(-1);
    nodes.forEach((node) => {
      if (node !== preferred) node.remove();
    });
  }
};

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1365, height: 768 },
  serviceWorkers: "block",
});

const results = new Array(paths.length);
let cursor = 0;

async function renderPage(index) {
  const pathname = paths[index];
  const page = await context.newPage();
  const errors = [];
  const failedScripts = [];

  page.on("pageerror", (error) => errors.push(error.message));
  page.on("requestfailed", (request) => {
    if (request.resourceType() === "script") {
      failedScripts.push(request.url());
    }
  });

  const started = Date.now();

  try {
    const response = await page.goto(`${ORIGIN}${pathname}`, {
      waitUntil: "domcontentloaded",
      timeout: TIMEOUT,
    });

    if (!response?.ok()) {
      throw new Error(`HTTP ${response?.status() ?? "unknown"}`);
    }

    await page.locator("main h1").first().waitFor({
      state: "visible",
      timeout: 45000,
    });

    await page
      .waitForLoadState("networkidle", {
        timeout: 12000,
      })
      .catch(() => {});

    await page.waitForTimeout(1000);

    await page.evaluate(normalizeMetadata);

    const metadata = await page.evaluate(() => {
      const schemas = [
        ...document.querySelectorAll('script[type="application/ld+json"]'),
      ];

      const invalidSchemas = schemas.filter((script) => {
        try {
          JSON.parse(script.textContent);
          return false;
        } catch {
          return true;
        }
      }).length;

      return {
        title: document.title,
        h1: document.querySelector("main h1")?.textContent.trim() ?? "",
        h1Count: document.querySelectorAll("h1").length,
        canonical: document.querySelector('link[rel="canonical"]')?.href ?? "",
        canonicalCount: document.querySelectorAll('link[rel="canonical"]')
          .length,
        descriptionCount: document.querySelectorAll('meta[name="description"]')
          .length,
        textLength:
          document.querySelector("#root")?.textContent.trim().length ?? 0,
        schemaCount: schemas.length,
        invalidSchemas,
      };
    });

    const expectedCanonical = `${DOMAIN}${pathname}`;

    if (
      metadata.h1Count !== 1 ||
      metadata.canonicalCount !== 1 ||
      metadata.descriptionCount !== 1 ||
      metadata.canonical !== expectedCanonical ||
      metadata.textLength < 500 ||
      metadata.invalidSchemas > 0 ||
      errors.length > 0 ||
      failedScripts.length > 0
    ) {
      throw new Error(
        JSON.stringify({
          metadata,
          runtimeErrors: errors.slice(0, 3),
          failedScripts: failedScripts.slice(0, 3),
        }),
      );
    }

    const html = (await page.content()).replace(
      /(<link\b[^>]*\brel=["']canonical["'][^>]*)(["'])data-rh=/gi,
      "$1$2 data-rh=",
    );
    const citySlug = pathname.slice(PREFIX.length);
    const output = join(OUTPUT_DIR, citySlug, "index.html");

    await mkdir(join(OUTPUT_DIR, citySlug), { recursive: true });
    await writeFile(output, html, "utf8");

    return {
      city: citySlug,
      status: "OK",
      sizeKiB: +(Buffer.byteLength(html) / 1024).toFixed(1),
      durationSeconds: +((Date.now() - started) / 1000).toFixed(1),
      h1: metadata.h1,
      schemaCount: metadata.schemaCount,
    };
  } catch (error) {
    return {
      city: pathname.slice(PREFIX.length),
      status: "FAILED",
      error: error.message.slice(0, 350),
      durationSeconds: +((Date.now() - started) / 1000).toFixed(1),
    };
  } finally {
    await page.close();
  }
}

async function worker() {
  while (cursor < paths.length) {
    const index = cursor++;
    const result = await renderPage(index);
    results[index] = result;
    console.log(
      `[${index + 1}/${paths.length}] ${result.city}: ${result.status}`,
    );
  }
}

try {
  await mkdir(OUTPUT_DIR, { recursive: true });
  console.log(`\nStarting prerender: ${paths.length} kota`);
  console.log(`Concurrency: ${CONCURRENCY}\n`);

  await Promise.all(
    Array.from({ length: Math.min(CONCURRENCY, paths.length) }, () => worker()),
  );

  console.log("\n=== PRERENDER BATCH REPORT ===");
  console.table(
    results.map(({ city, status, sizeKiB, durationSeconds }) => ({
      city,
      status,
      sizeKiB,
      durationSeconds,
    })),
  );

  const successful = results.filter((result) => result.status === "OK").length;
  const failed = results.filter((result) => result.status === "FAILED").length;

  const report = {
    generatedAt: new Date().toISOString(),
    total: paths.length,
    successful,
    failed,
    results,
  };

  await writeFile(
    join(OUTPUT_DIR, "report.json"),
    JSON.stringify(report, null, 2),
    "utf8",
  );

  console.log(`\nSuccess: ${successful}`);
  console.log(`Failed: ${failed}`);
  console.log(`Report: ${join(OUTPUT_DIR, "report.json")}`);

  if (failed) process.exitCode = 1;
} finally {
  await context.close();
  await browser.close();
}
