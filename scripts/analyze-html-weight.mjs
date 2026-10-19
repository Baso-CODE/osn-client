import { readFile } from "node:fs/promises";
import { chromium } from "playwright";

const files = {
  kota: "prerender-preview/kota/index.html",
  kabupaten: "prerender-preview/kabupaten/index.html",
  kecamatan: "prerender-preview/kecamatan/index.html",
  kelurahan: "prerender-preview/kelurahan/index.html",
};

const browser = await chromium.launch({ headless: true });

try {
  for (const [level, filename] of Object.entries(files)) {
    const html = await readFile(filename, "utf8");
    const page = await browser.newPage({ javaScriptEnabled: false });
    await page.setContent(html);

    const result = await page.evaluate(() => {
      const bytes = (value) => new TextEncoder().encode(value).length;
      const root = document.getElementById("root");
      const sections = [...root.querySelectorAll("section")];

      const sectionSizes = sections
        .map((section, index) => ({
          index: index + 1,
          heading:
            section
              .querySelector("h1,h2,h3")
              ?.textContent.trim()
              .slice(0, 65) ?? "Tanpa heading",
          bytes: bytes(section.outerHTML),
        }))
        .sort((a, b) => b.bytes - a.bytes)
        .slice(0, 7);

      return {
        totalBytes: bytes(document.documentElement.outerHTML),
        rootBytes: root ? bytes(root.outerHTML) : 0,
        rootElements: root ? root.querySelectorAll("*").length : 0,
        sections: sections.length,
        images: document.images.length,
        links: document.querySelectorAll("a").length,
        buttons: document.querySelectorAll("button").length,
        topSections: sectionSizes,
      };
    });

    console.log(`\n=== ${level.toUpperCase()} ===`);
    console.log(`Total: ${(result.totalBytes / 1024).toFixed(1)} KiB`);
    console.log(`Root: ${(result.rootBytes / 1024).toFixed(1)} KiB`);
    console.log(`Elemen DOM: ${result.rootElements}`);
    console.log(`Sections: ${result.sections}`);
    console.log(`Images: ${result.images}`);
    console.log(`Links: ${result.links}`);
    console.log(`Buttons: ${result.buttons}`);
    console.table(result.topSections);

    await page.close();
  }
} finally {
  await browser.close();
}
