import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const domain = "https://olimpiade.edumatrix-indonesia.com";
const prefix = "bimbel-osn-imo-jismo-iso-ksn-di-kota";
const dist = join(process.cwd(), "dist");

const pages = [
  {
    slug: "jakarta",
    name: "Jakarta",
  },
];

const template = await readFile(join(dist, "index.html"), "utf8");

for (const page of pages) {
  const pathname = `${prefix}/${page.slug}`;
  const canonical = `${domain}/${pathname}`;
  const title = `Bimbel Les Privat OSN di ${page.name} | Edumatrix`;
  const description = `Persiapan OSN SD, SMP, dan SMA di ${page.name}. Program bimbel Matematika, IPA, Fisika, Kimia, Biologi, dan Astronomi bersama mentor berpengalaman.`;

  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${canonical}" />`,
  ].join("\n    ");

  const html = template
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/<meta\s+name="description"[^>]*>/i, "")
    .replace(/<link\s+rel="canonical"[^>]*>/gi, "")
    .replace(/<meta\s+property="og:(?:type|title|description|url)"[^>]*>/gi, "")
    .replace("</head>", `    ${tags}\n  </head>`);

  const directory = join(dist, pathname);
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, "index.html"), html, "utf8");

  console.log(`SEO HTML generated: /${pathname}`);
}
