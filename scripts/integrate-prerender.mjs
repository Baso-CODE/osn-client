import { spawn } from "node:child_process";
import { cp, mkdir, readFile, rm, stat } from "node:fs/promises";
import { join, resolve } from "node:path";

const ROOT = process.cwd();
const DIST = resolve(ROOT, "dist");
const PREFIX = "bimbel-osn-imo-jismo-iso-ksn-di-kota";
const DOMAIN = "https://olimpiade.edumatrix-indonesia.com";
const ORIGIN = "http://127.0.0.1:4173";
const PREVIEW_DIR = resolve(ROOT, "prerender-preview");
const CITY_DIR = join(PREVIEW_DIR, "batch");

const EXPECTED_CITIES = 39;
const EXPECTED_KABUPATEN = 400;
const START_TIMEOUT = 60000;
const COMMAND_TIMEOUT = 30 * 60 * 1000;

const KABUPATEN_BATCHES = [
  [0, 20],
  [20, 50],
  [70, 50],
  [120, 50],
  [170, 50],
  [220, 50],
  [270, 50],
  [320, 50],
  [370, 30],
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function runCommand(args, options = {}) {
  return new Promise((resolvePromise, reject) => {
    const child = spawn("bun", args, {
      cwd: ROOT,
      stdio: "inherit",
      env: { ...process.env, ...options.env },
    });

    let finished = false;

    const timer = setTimeout(() => {
      if (finished) return;
      child.kill("SIGTERM");
      finish(new Error(`Command timeout: bun ${args.join(" ")}`));
    }, options.timeout ?? COMMAND_TIMEOUT);

    function finish(error) {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      if (error) reject(error);
      else resolvePromise();
    }

    child.once("error", finish);

    child.once("close", (code, signal) => {
      if (code === 0) finish();
      else
        finish(
          new Error(`Command gagal: bun ${args.join(" ")} (${code ?? signal})`),
        );
    });
  });
}

async function waitForPreview(server) {
  const started = Date.now();

  while (Date.now() - started < START_TIMEOUT) {
    if (server.exitCode !== null || server.signalCode !== null) {
      throw new Error("Vite Preview berhenti sebelum siap.");
    }

    try {
      const response = await fetch(ORIGIN, {
        signal: AbortSignal.timeout(3000),
      });

      if (response.ok) return;
    } catch {
      await sleep(500);
      continue;
    }

    await sleep(500);
  }

  throw new Error("Vite Preview tidak siap dalam 60 detik.");
}

async function readJSON(filename) {
  return JSON.parse(await readFile(filename, "utf8"));
}

async function prepareCityPages() {
  const report = await readJSON(join(CITY_DIR, "report.json"));
  const audit = await readJSON(join(CITY_DIR, "audit-report.json"));

  if (
    report.total !== EXPECTED_CITIES ||
    report.successful !== EXPECTED_CITIES ||
    report.failed !== 0 ||
    report.results?.length !== EXPECTED_CITIES ||
    audit.summary?.total !== EXPECTED_CITIES ||
    audit.summary?.passed !== EXPECTED_CITIES ||
    audit.summary?.failed !== 0 ||
    audit.summary?.withWarnings !== 0
  ) {
    throw new Error("Audit 39 kota tidak memenuhi syarat.");
  }

  const prepared = [];
  const seen = new Set();

  for (const item of report.results) {
    const slug = item.city;

    if (
      item.status !== "OK" ||
      typeof slug !== "string" ||
      !/^[a-z0-9-]+$/i.test(slug) ||
      seen.has(slug)
    ) {
      throw new Error(`Kota tidak valid atau duplikat: ${slug}`);
    }

    seen.add(slug);

    const pathname = `/${PREFIX}/${slug}`;
    const source = join(CITY_DIR, slug, "index.html");

    prepared.push(await preparePage(source, pathname));
  }

  return prepared;
}

async function preparePage(source, pathname) {
  const html = await readFile(source, "utf8");
  const canonical = `${DOMAIN}${pathname}`;

  if (
    !/<div\s+id=["']root["']/i.test(html) ||
    !/<h1\b/i.test(html) ||
    !html.includes(canonical) ||
    Buffer.byteLength(html) < 10000
  ) {
    throw new Error(`Snapshot HTML tidak valid: ${pathname}`);
  }

  return {
    source,
    pathname,
    bytes: Buffer.byteLength(html),
  };
}

async function prepareKabupatenPages() {
  const audit = await readJSON(join(PREVIEW_DIR, "kabupaten-final-audit.json"));

  if (
    audit.summary?.sitemapKabupaten !== EXPECTED_KABUPATEN ||
    audit.summary?.audited !== EXPECTED_KABUPATEN ||
    audit.summary?.passed !== EXPECTED_KABUPATEN ||
    audit.summary?.failed !== 0 ||
    audit.summary?.missing !== 0 ||
    audit.summary?.duplicateTitles !== 0 ||
    audit.summary?.duplicateDescriptions !== 0
  ) {
    throw new Error("Audit final 400 kabupaten tidak memenuhi syarat.");
  }

  const prepared = [];
  const seen = new Set();

  for (const [start, limit] of KABUPATEN_BATCHES) {
    const end = start + limit - 1;
    const dir = join(PREVIEW_DIR, `kabupaten-batch-${start}-${end}`);

    const report = await readJSON(join(dir, "report.json"));

    if (
      report.results?.length !== limit ||
      report.summary?.passed !== limit ||
      report.summary?.failed !== 0
    ) {
      throw new Error(`Batch kabupaten gagal: ${start}-${end}`);
    }

    for (const item of report.results) {
      const slug = item.slug;

      if (
        item.status !== "PASS" ||
        typeof slug !== "string" ||
        !/^[a-z0-9-]+\/[a-z0-9-]+$/i.test(slug) ||
        seen.has(slug)
      ) {
        throw new Error(`Kabupaten tidak valid atau duplikat: ${slug}`);
      }

      seen.add(slug);

      const pathname = `/${PREFIX}/${slug}`;
      const source = join(dir, ...slug.split("/"), "index.html");

      prepared.push(await preparePage(source, pathname));
    }
  }

  if (prepared.length !== EXPECTED_KABUPATEN) {
    throw new Error(`Jumlah kabupaten tidak sesuai: ${prepared.length}`);
  }

  return prepared;
}

async function mergePages(pages) {
  const seen = new Set();

  for (const item of pages) {
    if (seen.has(item.pathname)) {
      throw new Error(`Duplikasi pathname: ${item.pathname}`);
    }

    seen.add(item.pathname);
  }

  for (const item of pages) {
    const destination = join(DIST, item.pathname.slice(1), "index.html");

    await mkdir(resolve(DIST, item.pathname.slice(1)), {
      recursive: true,
    });

    await cp(item.source, destination);
  }

  const totalBytes = pages.reduce((sum, item) => sum + item.bytes, 0);

  console.log("\n=== PRERENDER INTEGRATION SUCCESS ===");
  console.log("Kota:", EXPECTED_CITIES);
  console.log("Kabupaten:", EXPECTED_KABUPATEN);
  console.log("Total:", pages.length);
  console.log(
    "Average HTML KiB:",
    (totalBytes / pages.length / 1024).toFixed(1),
  );
  console.log("Output:", DIST);
}

async function run() {
  let server;

  try {
    await stat(join(DIST, "index.html"));

    console.log("\n=== START PRERENDER INTEGRATION ===");

    server = spawn(
      "bunx",
      [
        "--bun",
        "vite",
        "preview",
        "--host",
        "127.0.0.1",
        "--port",
        "4173",
        "--strictPort",
      ],
      {
        cwd: ROOT,
        stdio: ["ignore", "inherit", "inherit"],
        env: { ...process.env },
      },
    );

    await waitForPreview(server);

    console.log("\n[1/5] Prerender 39 kota");
    await rm(CITY_DIR, { recursive: true, force: true });
    await runCommand(["scripts/prerender-batch.mjs"]);

    console.log("\n[2/5] Audit 39 kota");
    await runCommand(["scripts/audit-prerender-batch.mjs"]);

    console.log("\n[3/5] Prerender 400 kabupaten");

    for (const [start, limit] of KABUPATEN_BATCHES) {
      const end = start + limit - 1;

      console.log(`\nKabupaten batch ${start}-${end}`);

      await runCommand(["scripts/prerender-kabupaten-pilot.mjs"], {
        env: {
          KABUPATEN_START: String(start),
          KABUPATEN_LIMIT: String(limit),
          KABUPATEN_CONCURRENCY: "2",
        },
      });
    }

    console.log("\n[4/5] Audit 400 kabupaten");
    await runCommand(["scripts/audit-all-kabupaten.mjs"]);

    console.log("\n[5/5] Validasi dan integrasi");

    const cities = await prepareCityPages();
    const kabupatens = await prepareKabupatenPages();
    const pages = [...cities, ...kabupatens];

    if (pages.length !== 439) {
      throw new Error(`Total halaman tidak sesuai: ${pages.length}`);
    }

    await mergePages(pages);
  } finally {
    if (server && server.exitCode === null) {
      server.kill("SIGTERM");
    }
  }
}

try {
  await run();
} catch (error) {
  console.error("\n=== PRERENDER INTEGRATION FAILED ===");
  console.error(error);
  process.exitCode = 1;
}
