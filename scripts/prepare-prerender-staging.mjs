import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

const DIST = resolve("dist");
const BATCH = resolve("prerender-preview/batch");
const STAGING = resolve("prerender-staging/dist");
const PREFIX = "bimbel-osn-imo-jismo-iso-ksn-di-kota";
const DOMAIN = "https://olimpiade.edumatrix-indonesia.com";

const report = JSON.parse(await readFile(join(BATCH, "report.json"), "utf8"));
const audit = JSON.parse(
  await readFile(join(BATCH, "audit-report.json"), "utf8"),
);

if (
  report.total !== 39 ||
  report.successful !== 39 ||
  report.failed !== 0 ||
  audit.summary.passed !== 39 ||
  audit.summary.failed !== 0
) {
  throw new Error("Batch atau audit belum lolos 39/39.");
}

if (report.results.length !== 39) {
  throw new Error("Jumlah hasil batch tidak sesuai.");
}

const cities = new Set();

for (const item of report.results) {
  if (
    item.status !== "OK" ||
    !/^[a-z0-9-]+$/i.test(item.city) ||
    cities.has(item.city)
  ) {
    throw new Error(`Data kota tidak valid: ${item.city}`);
  }
  cities.add(item.city);
}

console.log("Preparing isolated prerender staging...");

await rm(STAGING, { recursive: true, force: true });
await mkdir(STAGING, { recursive: true });
await cp(DIST, STAGING, { recursive: true });

const results = [];

for (const city of cities) {
  const source = join(BATCH, city, "index.html");
  const html = await readFile(source, "utf8");
  const pathname = `/${PREFIX}/${city}`;
  const canonical = `${DOMAIN}${pathname}`;

  if (
    !html.includes('id="root"') ||
    !/<h1\b/i.test(html) ||
    !html.includes(canonical)
  ) {
    throw new Error(`HTML prerender tidak valid: ${city}`);
  }

  const destination = join(STAGING, PREFIX, city, "index.html");

  await mkdir(join(STAGING, PREFIX, city), {
    recursive: true,
  });
  await writeFile(destination, html, "utf8");

  results.push({
    city,
    sizeKiB: +(Buffer.byteLength(html) / 1024).toFixed(1),
  });
}

await writeFile(
  resolve("prerender-staging/manifest.json"),
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      total: results.length,
      results,
    },
    null,
    2,
  ),
  "utf8",
);

console.log("\n=== PRERENDER STAGING ===");
console.log("Status: READY");
console.log("Pages:", results.length);
console.log("Output:", STAGING);
console.log("Production dist: UNCHANGED");
