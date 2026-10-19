import { readFile } from "node:fs/promises";

const domain = "https://olimpiade.edumatrix-indonesia.com";
const prefix = "/bimbel-osn-imo-jismo-iso-ksn-di-kota/";
const sitemap = await readFile("public/sitemap.xml", "utf8");

const decode = (value) =>
  value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");

const urls = [...sitemap.matchAll(/<loc>\s*([\s\S]*?)\s*<\/loc>/gi)].map(
  (match) => decode(match[1].trim()),
);

const counts = {
  kota: 0,
  kabupaten: 0,
  kecamatan: 0,
  kelurahan: 0,
  lainnya: 0,
};

const seen = new Set();
const duplicates = [];
const invalid = [];
const groups = new Map();

for (const raw of urls) {
  let url;

  try {
    url = new URL(raw);
  } catch {
    invalid.push(raw);
    continue;
  }

  if (url.origin !== domain) {
    invalid.push(raw);
    continue;
  }

  const path = url.pathname.replace(/\/+$/, "");

  if (!path.startsWith(prefix)) {
    counts.lainnya++;
    continue;
  }

  if (seen.has(path)) {
    duplicates.push(raw);
    continue;
  }

  seen.add(path);

  const segments = path.slice(prefix.length).split("/");

  if (
    segments.length < 1 ||
    segments.length > 4 ||
    segments.some((s) => !/^[a-z0-9-]+$/i.test(s)) ||
    url.search ||
    url.hash
  ) {
    invalid.push(raw);
    continue;
  }

  const type = ["kota", "kabupaten", "kecamatan", "kelurahan"][
    segments.length - 1
  ];

  counts[type]++;

  const parent = segments[0];
  groups.set(parent, (groups.get(parent) ?? 0) + 1);
}

console.log("\n=== AUDIT SITEMAP OSN ===");
console.log(`Total URL XML: ${urls.length}`);
console.log(`Kota: ${counts.kota}`);
console.log(`Kabupaten: ${counts.kabupaten}`);
console.log(`Kecamatan: ${counts.kecamatan}`);
console.log(`Kelurahan: ${counts.kelurahan}`);
console.log(`URL lainnya: ${counts.lainnya}`);
console.log(`Duplikat URL wilayah: ${duplicates.length}`);
console.log(`Format/domain tidak valid: ${invalid.length}`);

console.log("\n=== URL PER KELOMPOK WILAYAH ===");
for (const [name, total] of [...groups].sort()) {
  console.log(`${name}: ${total}`);
}

console.log("\n=== CONTOH DUPLIKAT ===");
console.log(duplicates.slice(0, 10));

console.log("\n=== CONTOH INVALID ===");
console.log(invalid.slice(0, 10));
