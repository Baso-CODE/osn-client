import { readFile } from "node:fs/promises";

const files = {
  kota: "prerender-preview/kota/index.html",
  kabupaten: "prerender-preview/kabupaten/index.html",
  kecamatan: "prerender-preview/kecamatan/index.html",
  kelurahan: "prerender-preview/kelurahan/index.html",
};

const size = (value) => `${(Buffer.byteLength(value) / 1024).toFixed(1)} KiB`;

const results = [];

for (const [level, filename] of Object.entries(files)) {
  const html = await readFile(filename, "utf8");
  const root = html.match(
    /<div id="root"[^>]*>([\s\S]*?)<\/div>\s*<div id="app-skeleton"/i,
  );
  const styles = [...html.matchAll(/<style\b[^>]*>[\s\S]*?<\/style>/gi)];
  const scripts = [...html.matchAll(/<script\b[^>]*>[\s\S]*?<\/script>/gi)];
  const jsonld = [
    ...html.matchAll(
      /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
    ),
  ];

  let invalidJsonLd = 0;
  for (const script of jsonld) {
    try {
      JSON.parse(script[1]);
    } catch {
      invalidJsonLd++;
    }
  }

  const canonical = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/gi)];
  const descriptions = [
    ...html.matchAll(/<meta\b[^>]*name="description"[^>]*>/gi),
  ];

  results.push({
    level,
    total: size(html),
    inlineCSS: size(styles.map((match) => match[0]).join("")),
    inlineJS: size(scripts.map((match) => match[0]).join("")),
    h1: (html.match(/<h1\b/gi) ?? []).length,
    canonical: canonical.length,
    description: descriptions.length,
    jsonld: jsonld.length,
    invalidJsonLd,
    rootBoundaryFound: Boolean(root),
  });
}

console.log("\n=== AUDIT PRERENDER OSN ===");
console.table(results);

const totalBytes = await Promise.all(
  Object.values(files).map(async (filename) =>
    Buffer.byteLength(await readFile(filename)),
  ),
);

const average = totalBytes.reduce((a, b) => a + b, 0) / totalBytes.length;
console.log(`Rata-rata HTML: ${size("x".repeat(Math.round(average)))}`);
console.log(
  `Estimasi 6.312 URL: ${((average * 6312) / 1024 ** 3).toFixed(2)} GiB`,
);
console.log(
  "Catatan: estimasi memakai rata-rata empat sampel, bukan ukuran aktual seluruh wilayah.",
);
