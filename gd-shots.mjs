import { chromium } from "playwright";

const url = "http://localhost:3000/services/business-services/graphic-designing-&-video-editing";
const out = "/tmp/opencode";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(3000);

const height = await page.evaluate(() => document.body.scrollHeight);
for (let y = 0; y < height; y += 650) {
  await page.evaluate((top) => window.scrollTo(0, top), y);
  await page.waitForTimeout(650);
}
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(1200);

for (const [name, y] of [
  ["specimen", 800],
  ["why", 2100],
  ["deliverables", 3000],
]) {
  await page.evaluate((top) => window.scrollTo(0, top), y);
  await page.waitForTimeout(1100);
  await page.screenshot({ path: `${out}/gd-${name}.png` });
}

await page.setViewportSize({ width: 390, height: 844 });
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(1000);
for (const [name, y] of [["specimen-m", 700], ["why-m", 1800], ["deliverables-m", 2800]]) {
  await page.evaluate((top) => window.scrollTo(0, top), y);
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${out}/gd-${name}.png` });
}

await browser.close();
console.log("done");
