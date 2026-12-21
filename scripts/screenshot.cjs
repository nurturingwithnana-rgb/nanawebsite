// Usage: node scripts/screenshot.cjs <url> <outDir> [#section]
// Saves desktop (full page) and phone screenshots of the running preview.
const { chromium } = require('playwright');
const [url = 'http://localhost:5173', out = '.', hash = ''] = process.argv.slice(2);
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  if (hash) {
    await page.locator(hash).scrollIntoViewIfNeeded();
    await page.evaluate((h) => document.querySelector(h).scrollIntoView(), hash);
    await page.waitForTimeout(300);
  }
  await page.screenshot({ path: `${out}/preview-desktop.png`, fullPage: !hash });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(400);
  if (hash) await page.evaluate((h) => document.querySelector(h).scrollIntoView(), hash);
  await page.screenshot({ path: `${out}/preview-phone.png` });
  await browser.close();
  console.log(`Saved ${out}/preview-desktop.png and ${out}/preview-phone.png`);
})();
