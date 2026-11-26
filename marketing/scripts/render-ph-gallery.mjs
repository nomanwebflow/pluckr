// Renders each .slide in marketing/brand/producthunt/gallery.html to a 2540 x 1520 PNG (Product Hunt gallery, 2x).
// Usage: node marketing/scripts/render-ph-gallery.mjs
import { chromium } from "playwright-core";
import { pathToFileURL } from "node:url";
import path from "node:path";

const file = path.resolve("marketing/brand/producthunt/gallery.html");
const browser = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" });
const page = await browser.newPage({ viewport: { width: 1350, height: 900 }, deviceScaleFactor: 2 });
await page.goto(pathToFileURL(file).href);
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(400);
for (const id of await page.$$eval(".slide", (els) => els.map((e) => e.id))) {
  const out = path.join(path.dirname(file), `${id}.png`);
  await page.locator(`#${id}`).screenshot({ path: out });
  console.log(out);
}
await browser.close();
