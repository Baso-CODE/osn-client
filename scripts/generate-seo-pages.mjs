import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve, sep } from "node:path";

const domain = "https://olimpiade.edumatrix-indonesia.com";
const prefix = "/bimbel-osn-imo-jismo-iso-ksn-di-kota";
const root = process.cwd();
const dist = resolve(root, "dist");
const sitemapPath = join(root, "public/sitemap.xml");

const template = await readFile(join(dist, "index.html"), "utf8");
const sitemap = await readFile(sitemapPath, "utf8");

const decodeXML = (value) =>
  value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");

const escapeHTML = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const formatName = (slug) =>
  decodeURIComponent(slug)
    .split("-")
    .map((word) => (word ? word[0].toUpperCase() + word.slice(1) : ""))
    .join(" ");

const urls = [...sitemap.matchAll(/<loc>\s*([\s\S]*?)\s*<\/loc>/gi)].map(
  (match) => decodeXML(match[1].trim()),
);

const paths = new Set();

for (const rawUrl of urls) {
  let url;
  try {
    url = new URL(rawUrl);
  } catch {
    continue;
  }

  if (url.origin !== domain) continue;

  const pathname = url.pathname.replace(/\/+$/, "");

  if (!pathname.startsWith(`${prefix}/`)) continue;

  const segments = pathname.slice(prefix.length + 1).split("/");

  if (segments.length < 1 || segments.length > 4) continue;

  if (
    segments.some(
      (segment) =>
        !/^[a-z0-9-]+$/i.test(segment) || segment === "." || segment === "..",
    )
  )
    continue;

  paths.add(pathname);
}

const counters = {
  kota: 0,
  kabupaten: 0,
  kecamatan: 0,
  kelurahan: 0,
};

for (const pathname of paths) {
  const segments = pathname.slice(prefix.length + 1).split("/");
  const level = segments.length;
  const location = formatName(segments[level - 1]);
  const canonical = `${domain}${pathname}`;

  const area = ["Kota", "Kabupaten", "Kecamatan", "Kelurahan"][level - 1];

  const title = `Bimbel Les Privat OSN di ${location} | Edumatrix`;

  const description =
    `Program persiapan OSN SD, SMP, dan SMA di ${location}. ` +
    `Bimbingan Matematika, IPA, Fisika, Kimia, Biologi, ` +
    `dan Astronomi bersama mentor berpengalaman.`;

  const tags = [
    `<title>${escapeHTML(title)}</title>`,
    `<meta name="description" content="${escapeHTML(description)}" />`,
    `<link rel="canonical" href="${escapeHTML(canonical)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${escapeHTML(title)}" />`,
    `<meta property="og:description" content="${escapeHTML(description)}" />`,
    `<meta property="og:url" content="${escapeHTML(canonical)}" />`,
  ].join("\n    ");

  const html = template
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/<meta\s+name="description"[^>]*>/gi, "")
    .replace(/<link\s+rel="canonical"[^>]*>/gi, "")
    .replace(/<meta\s+property="og:(?:type|title|description|url)"[^>]*>/gi, "")
    .replace("</head>", `    ${tags}\n  </head>`);

  const targetDirectory = resolve(dist, pathname.slice(1));

  if (!targetDirectory.startsWith(dist + sep)) {
    throw new Error(`Unsafe output path: ${pathname}`);
  }

  await mkdir(targetDirectory, { recursive: true });
  await writeFile(join(targetDirectory, "index.html"), html, "utf8");

  const key = ["kota", "kabupaten", "kecamatan", "kelurahan"][level - 1];

  counters[key]++;
}

console.log("\n=== SEO HTML GENERATION ===");
console.log(`Sitemap URLs: ${urls.length}`);
console.log(`Kota: ${counters.kota}`);
console.log(`Kabupaten: ${counters.kabupaten}`);
console.log(`Kecamatan: ${counters.kecamatan}`);
console.log(`Kelurahan: ${counters.kelurahan}`);
console.log(`Total generated: ${paths.size}`);
console.log("===========================\n");
