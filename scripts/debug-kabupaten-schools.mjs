import { chromium } from "playwright";

const url =
  "http://127.0.0.1:4173/bimbel-osn-imo-jismo-iso-ksn-di-kota/makassar/luwu-utara";
const browser = await chromium.launch();
const page = await browser.newPage({ serviceWorkers: "block" });

const requests = [];
const errors = [];

page.on("response", (response) => {
  if (/sekolah|school/i.test(response.url())) {
    requests.push({
      status: response.status(),
      url: response.url(),
    });
  }
});

page.on("requestfailed", (request) => {
  if (/sekolah|school/i.test(request.url())) {
    requests.push({
      status: "REQUEST_FAILED",
      url: request.url(),
      error: request.failure()?.errorText,
    });
  }
});

page.on("pageerror", (error) => errors.push(error.message));

try {
  await page.goto(url, {
    waitUntil: "domcontentloaded",
    timeout: 60000,
  });

  await page.locator("main h1").waitFor({
    state: "visible",
    timeout: 45000,
  });

  for (const seconds of [2, 5, 10]) {
    await page.waitForTimeout(
      seconds * 1000 - (seconds === 2 ? 0 : seconds === 5 ? 2000 : 5000),
    );

    const result = await page.evaluate(() => ({
      schoolSection: [...document.querySelectorAll("h2")].some((heading) =>
        heading.textContent.includes("Daftar Sekolah Target"),
      ),
      textLength: document.querySelector("#root")?.innerText.length ?? 0,
    }));

    console.log(`AFTER ${seconds}s`, result);
  }

  console.log("\n=== SCHOOL API RESPONSES ===");
  console.table(requests);

  console.log("\n=== RUNTIME ERRORS ===");
  console.table(errors);
} finally {
  await browser.close();
}
