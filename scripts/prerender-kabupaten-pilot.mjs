import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { chromium } from "playwright";

const ORIGIN = "http://127.0.0.1:4173";
const DOMAIN = "https://olimpiade.edumatrix-indonesia.com";
const PREFIX = "/bimbel-osn-imo-jismo-iso-ksn-di-kota/";
const SITEMAP = resolve("public/sitemap.xml");

const START = Number(process.env.KABUPATEN_START ?? 0);
const LIMIT = Number(process.env.KABUPATEN_LIMIT ?? 20);
const CONCURRENCY = Number(process.env.KABUPATEN_CONCURRENCY ?? 2);
const ONLY_SLUG = (process.env.KABUPATEN_ONLY ?? "").trim();
const MAX_ATTEMPTS = 3;
const PAGE_TIMEOUT = 60000;
const API_TIMEOUT = 45000;

if (
  !Number.isSafeInteger(START) ||
  START < 0 ||
  !Number.isSafeInteger(LIMIT) ||
  LIMIT < 1 ||
  LIMIT > 400 ||
  !Number.isSafeInteger(CONCURRENCY) ||
  CONCURRENCY < 1 ||
  CONCURRENCY > 3
) {
  throw new Error("Konfigurasi START, LIMIT, atau CONCURRENCY tidak valid.");
}

const OUTPUT = resolve(
  `prerender-preview/kabupaten-batch-${START}-${START + LIMIT - 1}`,
);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const normalizeLocation = (value) =>
  String(value ?? "")
    .toLowerCase()
    .replace(/[-\s]+/g, " ")
    .trim();

function getKabupatenPaths(xml) {
  const paths = new Set();

  for (const match of xml.matchAll(/<loc>\s*([\s\S]*?)\s*<\/loc>/gi)) {
    try {
      const raw = match[1].trim().replace(/&amp;/g, "&");
      const url = new URL(raw);

      if (url.origin !== DOMAIN || url.search || url.hash) continue;
      if (!url.pathname.startsWith(PREFIX)) continue;

      const segments = url.pathname
        .slice(PREFIX.length)
        .replace(/\/+$/, "")
        .split("/");

      if (
        segments.length !== 2 ||
        !segments.every((segment) => /^[a-zA-Z0-9-]+$/.test(segment))
      ) {
        continue;
      }

      paths.add(`${PREFIX}${segments.join("/")}`);
    } catch {
      continue;
    }
  }

  return [...paths];
}

function matchesKabupatenAPI(response, slug) {
  try {
    const url = new URL(response.url());
    const prefix = "/kabupatens/seo/slug/";

    if (!url.pathname.includes(prefix)) return false;

    const apiSlug = decodeURIComponent(
      url.pathname.slice(url.pathname.indexOf(prefix) + prefix.length),
    );

    return (
      apiSlug.toLowerCase() === slug.toLowerCase() &&
      response.request().method() === "GET"
    );
  } catch {
    return false;
  }
}

async function inspectPage(page) {
  return page.evaluate(() => {
    const selectors = [
      'meta[name="description"]',
      'link[rel="canonical"]',
      'meta[property="og:type"]',
      'meta[property="og:url"]',
      'meta[property="og:title"]',
      'meta[property="og:description"]',
      'meta[name="twitter:title"]',
      'meta[name="twitter:description"]',
    ];

    for (const selector of selectors) {
      const elements = [...document.head.querySelectorAll(selector)];
      if (elements.length < 2) continue;

      const preferred =
        elements.find((el) => el.hasAttribute("data-rh")) ?? elements.at(-1);

      elements.forEach((el) => {
        if (el !== preferred) el.remove();
      });
    }

    const schemas = [
      ...document.querySelectorAll('script[type="application/ld+json"]'),
    ];

    let invalidJsonLd = 0;

    for (const schema of schemas) {
      try {
        JSON.parse(schema.textContent);
      } catch {
        invalidJsonLd++;
      }
    }

    const root = document.getElementById("root");
    const text = root?.innerText?.trim() ?? "";

    const schoolSection = [...document.querySelectorAll("h2")].some((heading) =>
      heading.textContent.includes("Daftar Sekolah Target Bimbel OSN"),
    );

    return {
      title: document.title.trim(),
      h1: document.querySelector("main h1")?.textContent.trim() ?? "",
      h1Count: document.querySelectorAll("h1").length,
      canonical: document.querySelector('link[rel="canonical"]')?.href ?? "",
      canonicalCount: document.querySelectorAll('link[rel="canonical"]').length,
      description:
        document.querySelector('meta[name="description"]')?.content ?? "",
      descriptionCount: document.querySelectorAll('meta[name="description"]')
        .length,
      textLength: text.length,
      rootElements: root?.querySelectorAll("*").length ?? 0,
      schoolSection,
      invalidJsonLd,
      loadingText: /(?:sedang memuat|memuat data|loading\.{2,})/i.test(text),
    };
  });
}

function validatePage(meta, pathname, data) {
  const issues = [];
  const slug = pathname.split("/").at(-1);
  const expectedName = normalizeLocation(slug);
  const h1 = normalizeLocation(meta.h1);

  if (meta.h1Count !== 1) issues.push("H1_COUNT");
  if (!h1.includes(expectedName)) issues.push("H1_WRONG_LOCATION");
  if (meta.canonicalCount !== 1) issues.push("CANONICAL_COUNT");

  if (meta.canonical !== `${DOMAIN}${pathname}`) {
    issues.push("CANONICAL_MISMATCH");
  }

  if (meta.descriptionCount !== 1 || !meta.description) {
    issues.push("DESCRIPTION_INVALID");
  }

  if (meta.textLength < 1000) issues.push("CONTENT_TOO_SHORT");
  if (meta.rootElements < 100) issues.push("DOM_TOO_SMALL");
  if (meta.invalidJsonLd) issues.push("INVALID_JSONLD");
  if (meta.loadingText) issues.push("LOADING_CONTENT");

  if (data.schools.length > 0 && !meta.schoolSection) {
    issues.push("SCHOOL_SECTION_MISSING");
  }

  return issues;
}

async function saveHTML(slug, html) {
  const directory = join(OUTPUT, ...slug.split("/"));
  const filename = join(directory, "index.html");
  const temporary = join(directory, "index.html.tmp");

  await mkdir(directory, { recursive: true });
  await writeFile(temporary, html, "utf8");
  await rename(temporary, filename);

  return filename;
}

async function renderAttempt(context, pathname, attempt) {
  const slug = pathname.slice(PREFIX.length);
  const kabupatenSlug = slug.split("/")[1];
  const page = await context.newPage();
  const runtimeErrors = [];
  const failedScripts = [];
  const started = Date.now();

  page.on("pageerror", (error) => {
    runtimeErrors.push(error.message);
  });

  page.on("requestfailed", (request) => {
    if (request.resourceType() === "script") {
      failedScripts.push(request.url());
    }
  });

  try {
    const [apiResponse, pageResponse] = await Promise.all([
      page.waitForResponse(
        (response) => matchesKabupatenAPI(response, kabupatenSlug),
        { timeout: API_TIMEOUT },
      ),
      page.goto(`${ORIGIN}${pathname}`, {
        waitUntil: "domcontentloaded",
        timeout: PAGE_TIMEOUT,
      }),
    ]);

    if (!pageResponse?.ok()) {
      throw new Error(`PAGE_HTTP_${pageResponse?.status() ?? "UNKNOWN"}`);
    }

    if (!apiResponse.ok()) {
      throw new Error(`API_HTTP_${apiResponse.status()}`);
    }

    const apiResult = await apiResponse.json();
    const data = apiResult?.data;

    if (!data || !Array.isArray(data.schools)) {
      throw new Error("INVALID_API_DATA");
    }

    if (
      typeof data.slug !== "string" ||
      data.slug.toLowerCase() !== kabupatenSlug.toLowerCase()
    ) {
      throw new Error(
        `API_SLUG_MISMATCH expected=${kabupatenSlug} received=${data.slug}`,
      );
    }

    await page.locator("main h1").first().waitFor({
      state: "visible",
      timeout: 30000,
    });

    if (data.schools.length > 0) {
      await page
        .getByRole("heading", {
          name: /Daftar Sekolah Target Bimbel OSN/,
        })
        .waitFor({
          state: "visible",
          timeout: 20000,
        });
    }

    await page
      .waitForLoadState("networkidle", {
        timeout: 12000,
      })
      .catch(() => {});

    await page.waitForFunction(
      ({ name, hasSchools }) => {
        const root = document.getElementById("root");
        const h1 = document.querySelector("main h1");
        if (!root || !h1) return false;

        const normalize = (value) =>
          String(value ?? "")
            .toLowerCase()
            .replace(/[-\s]+/g, " ")
            .trim();

        const validHeading = normalize(h1.textContent).includes(
          normalize(name),
        );

        if (!validHeading) return false;

        if (hasSchools) {
          return [...document.querySelectorAll("h2")].some((node) =>
            node.textContent.includes("Daftar Sekolah Target Bimbel OSN"),
          );
        }

        return root.innerText.trim().length >= 1000;
      },
      {
        name: kabupatenSlug.replace(/-/g, " ").toLowerCase(),
        hasSchools: data.schools.length > 0,
      },
      { timeout: 20000 },
    );

    await page.waitForTimeout(800);

    const metadata = await inspectPage(page);
    const issues = validatePage(metadata, pathname, data);

    if (runtimeErrors.length) issues.push("RUNTIME_ERRORS");
    if (failedScripts.length) issues.push("FAILED_SCRIPTS");

    if (issues.length) {
      throw new Error(issues.join(", "));
    }

    const html = await page.content();

    if (
      !/<h1\b/i.test(html) ||
      !html.includes(`${DOMAIN}${pathname}`) ||
      !/<div\s+id=["']root["']/i.test(html)
    ) {
      throw new Error("INVALID_SNAPSHOT_HTML");
    }

    const filename = await saveHTML(slug, html);

    return {
      slug,
      status: "PASS",
      attempt,
      apiStatus: apiResponse.status(),
      apiSchoolsCount: data.schools.length,
      schoolSection: metadata.schoolSection,
      h1: metadata.h1,
      sizeKiB: +(Buffer.byteLength(html) / 1024).toFixed(1),
      textLength: metadata.textLength,
      durationSeconds: +((Date.now() - started) / 1000).toFixed(1),
      file: filename,
    };
  } finally {
    await page.close();
  }
}

async function run() {
  const sitemap = await readFile(SITEMAP, "utf8");
  const allPaths = getKabupatenPaths(sitemap);
  const paths = allPaths.slice(START, START + LIMIT);

  if (!paths.length || paths.length !== LIMIT) {
    throw new Error(
      `Batch tidak lengkap. Total URL kabupaten: ${allPaths.length}, START=${START}, LIMIT=${LIMIT}`,
    );
  }

  console.log("\n=== KABUPATEN PRERENDER ===");
  console.log(`Total kabupaten dalam sitemap: ${allPaths.length}`);
  console.log(`Start: ${START}`);
  console.log(`Limit: ${LIMIT}`);
  console.log(`Concurrency: ${CONCURRENCY}`);
  console.log(`Output: ${OUTPUT}\n`);

  const reportFile = join(OUTPUT, "report.json");
  const validSlugs = paths.map((pathname) => pathname.slice(PREFIX.length));
  const selectedIndex = ONLY_SLUG ? validSlugs.indexOf(ONLY_SLUG) : -1;
  if (ONLY_SLUG && selectedIndex === -1) {
    throw new Error(
      `Slug ${ONLY_SLUG} tidak termasuk batch ${START}-${START + LIMIT - 1}`,
    );
  }

  let previousReport = null;
  if (ONLY_SLUG) {
    try {
      previousReport = JSON.parse(await readFile(reportFile, "utf8"));
    } catch {
      throw new Error(`Report batch tidak ditemukan: ${reportFile}`);
    }
    if (
      !Array.isArray(previousReport.results) ||
      previousReport.results.length !== paths.length ||
      previousReport.results.some(
        (item, index) => item?.slug !== validSlugs[index],
      )
    ) {
      throw new Error(
        "Report lama tidak sesuai dengan urutan sitemap. Proses dibatalkan.",
      );
    }
    console.log(`Mode recovery: hanya ${ONLY_SLUG}`);
  } else {
    await rm(OUTPUT, { recursive: true, force: true });
    await mkdir(OUTPUT, { recursive: true });
  }

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1365, height: 768 },
    serviceWorkers: "block",
  });

  const results = ONLY_SLUG
    ? previousReport.results.map((item) => ({ ...item }))
    : new Array(paths.length);
  const indices = ONLY_SLUG ? [selectedIndex] : paths.map((_, index) => index);
  let cursor = 0;

  async function worker() {
    while (cursor < indices.length) {
      const index = indices[cursor++];
      const pathname = paths[index];
      const slug = pathname.slice(PREFIX.length);

      for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
        try {
          results[index] = await renderAttempt(context, pathname, attempt);
          break;
        } catch (error) {
          console.error(
            `[${index + 1}/${paths.length}] ${slug} attempt ${attempt}: ${error.message}`,
          );

          if (attempt === MAX_ATTEMPTS) {
            results[index] = {
              slug,
              status: "FAILED",
              attempt,
              error: error.message,
            };
          } else {
            await sleep(attempt * 1000);
          }
        }
      }

      console.log(
        `[${index + 1}/${paths.length}] ${slug}: ${results[index].status}`,
      );
    }
  }

  try {
    await Promise.all(
      Array.from({ length: Math.min(CONCURRENCY, indices.length) }, () =>
        worker(),
      ),
    );
  } finally {
    await context.close();
    await browser.close();
  }

  const passed = results.filter((item) => item.status === "PASS");
  const failed = results.filter((item) => item.status === "FAILED");
  const averageKiB = passed.length
    ? passed.reduce((sum, item) => sum + item.sizeKiB, 0) / passed.length
    : 0;

  const summary = {
    totalAvailable: allPaths.length,
    total: results.length,
    passed: passed.length,
    failed: failed.length,
    withSchools: passed.filter((item) => item.apiSchoolsCount > 0).length,
    withoutSchools: passed.filter((item) => item.apiSchoolsCount === 0).length,
    averageKiB: +averageKiB.toFixed(1),
  };

  const report = {
    generatedAt: new Date().toISOString(),
    start: START,
    limit: LIMIT,
    output: OUTPUT,
    summary,
    results,
  };

  await writeFile(reportFile, JSON.stringify(report, null, 2), "utf8");

  console.log("\n=== KABUPATEN BATCH REPORT ===");
  console.table(
    results.map((item) => ({
      slug: item.slug,
      status: item.status,
      attempt: item.attempt,
      schools: item.apiSchoolsCount,
      sizeKiB: item.sizeKiB,
      error: item.error,
    })),
  );

  console.log("\n=== SUMMARY ===");
  console.table(summary);
  console.log(`\nReport: ${join(OUTPUT, "report.json")}`);

  if (failed.length) process.exitCode = 1;
}

await run();
