import { spawn } from "node:child_process";
import { cp, mkdir, readFile, rm, stat } from "node:fs/promises";
import { join, resolve } from "node:path";

const ROOT = process.cwd();
const DIST = resolve(ROOT, "dist");
const BATCH = resolve(ROOT, "prerender-preview/batch");
const PREFIX = "bimbel-osn-imo-jismo-iso-ksn-di-kota";
const ORIGIN = "http://127.0.0.1:4173";
const EXPECTED_CITIES = 39;
const START_TIMEOUT = 60000;
const BATCH_TIMEOUT = 20 * 60 * 1000;

function execute(args, timeout = BATCH_TIMEOUT) {
  return new Promise((resolvePromise, reject) => {
    const child = spawn("bun", args, {
      cwd: ROOT,
      stdio: "inherit",
      env: { ...process.env },
    });

    const timer = setTimeout(() => {
      child.kill("SIGTERM");
      reject(new Error(`Timeout: bun ${args.join(" ")}`));
    }, timeout);

    child.once("error", (error) => {
      clearTimeout(timer);
      reject(error);
    });

    child.once("exit", (code, signal) => {
      clearTimeout(timer);
      if (code === 0) {
        resolvePromise();
      } else {
        reject(
          new Error(`Command gagal: bun ${args.join(" ")} (${code ?? signal})`),
        );
      }
    });
  });
}

async function waitForPreview(server) {
  const started = Date.now();

  while (Date.now() - started < START_TIMEOUT) {
    if (server.exitCode !== null) {
      throw new Error("Vite Preview berhenti sebelum siap.");
    }

    try {
      const response = await fetch(ORIGIN, {
        signal: AbortSignal.timeout(3000),
      });
      if (response.ok) return;
    } catch {
      // Preview belum siap.
    }

    await new Promise((resolvePromise) => setTimeout(resolvePromise, 500));
  }

  throw new Error("Vite Preview tidak siap dalam 60 detik.");
}

async function validateAndMerge() {
  const report = JSON.parse(await readFile(join(BATCH, "report.json"), "utf8"));
  const audit = JSON.parse(
    await readFile(join(BATCH, "audit-report.json"), "utf8"),
  );

  if (
    report.total !== EXPECTED_CITIES ||
    report.successful !== EXPECTED_CITIES ||
    report.failed !== 0 ||
    audit.summary.total !== EXPECTED_CITIES ||
    audit.summary.passed !== EXPECTED_CITIES ||
    audit.summary.failed !== 0 ||
    audit.summary.withWarnings !== 0
  ) {
    throw new Error("Validasi batch 39 kota tidak memenuhi syarat.");
  }

  const cities = new Set();
  const prepared = [];

  for (const item of report.results) {
    if (
      item.status !== "OK" ||
      !/^[a-z0-9-]+$/i.test(item.city) ||
      cities.has(item.city)
    ) {
      throw new Error(`Data kota tidak valid: ${item.city}`);
    }

    cities.add(item.city);

    const pathname = `/${PREFIX}/${item.city}`;
    const expectedCanonical = `https://olimpiade.edumatrix-indonesia.com${pathname}`;

    const source = join(BATCH, item.city, "index.html");
    const html = await readFile(source, "utf8");

    if (
      !/<div\s+id=["']root["']/i.test(html) ||
      !/<h1\b/i.test(html) ||
      !html.includes(expectedCanonical)
    ) {
      throw new Error(`HTML tidak valid: ${item.city}`);
    }

    prepared.push({
      city: item.city,
      source,
      bytes: Buffer.byteLength(html),
    });
  }

  if (cities.size !== EXPECTED_CITIES) {
    throw new Error("Jumlah kota unik tidak sesuai.");
  }

  for (const item of prepared) {
    const destination = join(DIST, PREFIX, item.city, "index.html");

    await mkdir(join(DIST, PREFIX, item.city), {
      recursive: true,
    });

    await cp(item.source, destination);
  }

  const totalBytes = prepared.reduce((sum, item) => sum + item.bytes, 0);

  console.log("\n=== PRERENDER INTEGRATION ===");
  console.log("Pages:", prepared.length);
  console.log("Average KiB:", (totalBytes / prepared.length / 1024).toFixed(1));
  console.log("Output:", DIST);
  console.log("Status: SUCCESS");
}

let server;

try {
  await stat(join(DIST, "index.html"));
  await rm(BATCH, { recursive: true, force: true });

  console.log("Starting Vite Preview...");

  server = spawn(
    "bunx",
    [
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

  console.log("Prerendering 39 cities...");
  await execute(["scripts/prerender-batch.mjs"]);

  console.log("Auditing prerender results...");
  await execute(["scripts/audit-prerender-batch.mjs"]);

  await validateAndMerge();
} catch (error) {
  console.error("\nPRERENDER INTEGRATION FAILED:");
  console.error(error.message);
  process.exitCode = 1;
} finally {
  if (server && server.exitCode === null) {
    server.kill("SIGTERM");
  }
}
