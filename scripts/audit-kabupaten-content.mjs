import { readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { chromium } from "playwright";

const DIR = resolve("prerender-preview/kabupaten-pilot");
const report = JSON.parse(await readFile(join(DIR, "report.json"), "utf8"));
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ javaScriptEnabled: false });
const results = [];

const formatSlug = (slug) =>
  decodeURIComponent(slug).replace(/-/g, " ").toLowerCase();

try {
  for (const item of report.results) {
    if (item.status !== "PASS") continue;

    const parts = item.slug.split("/");
    const html = await readFile(join(DIR, ...parts, "index.html"), "utf8");

    await page.setContent(html, { waitUntil: "domcontentloaded" });

    const data = await page.evaluate(() => {
      const root = document.getElementById("root");
      const text = root?.innerText?.trim() ?? "";
      const headings = [...document.querySelectorAll("h2,h3")]
        .map((el) => el.textContent.trim())
        .filter(Boolean);

      return {
        title: document.title,
        h1: document.querySelector("main h1")?.textContent.trim() ?? "",
        text,
        headings,
        schoolCards: [...document.querySelectorAll("section")]
          .filter((section) =>
            section.textContent.includes("Daftar Sekolah Target Bimbel OSN"),
          )
          .flatMap((section) => [...section.querySelectorAll("h3")]).length,
      };
    });

    const area = formatSlug(parts.at(-1));
    const normalizedH1 = data.h1.toLowerCase().replace(/\s+/g, " ");
    const matchesArea = normalizedH1.includes(area);
    const schoolSection = data.headings.some((heading) =>
      heading.includes("Daftar Sekolah Target Bimbel OSN"),
    );

    results.push({
      slug: item.slug,
      h1: data.h1,
      matchesArea,
      schoolSection,
      schoolCards: data.schoolCards,
      textLength: data.text.length,
      loadingText: /\b(?:memuat data|sedang memuat|loading)\b/i.test(data.text),
      status: matchesArea && data.text.length >= 1000 ? "REVIEW" : "FAILED",
    });
  }
} finally {
  await browser.close();
}

console.log("\n=== AUDIT KONTEN KABUPATEN ===");
console.table(
  results.map((item) => ({
    slug: item.slug,
    matchesArea: item.matchesArea,
    schoolSection: item.schoolSection,
    schoolCards: item.schoolCards,
    textLength: item.textLength,
    loadingText: item.loadingText,
    status: item.status,
  })),
);

console.log("\n=== CONTOH H1 ===");
console.table(results.slice(0, 5).map(({ slug, h1 }) => ({ slug, h1 })));

console.log("\n=== SUMMARY ===");
console.log("Total:", results.length);
console.log("H1 sesuai wilayah:", results.filter((r) => r.matchesArea).length);
console.log("Section sekolah:", results.filter((r) => r.schoolSection).length);
console.log("Ada teks loading:", results.filter((r) => r.loadingText).length);
console.log(
  "Perlu diperiksa:",
  results.filter((r) => r.status === "REVIEW").length,
);
console.log("Gagal:", results.filter((r) => r.status === "FAILED").length);

await writeFile(
  join(DIR, "content-audit.json"),
  JSON.stringify(results, null, 2),
);

if (results.some((r) => r.status === "FAILED")) process.exitCode = 1;
