// Usage: node scripts/screenshot.mjs <path> [width] [out]
// Captures a full-page screenshot of the running dev server with the system Edge/Chrome.
import { chromium } from 'playwright-core';

const [path = '/', width = '1440', out = 'screenshot.png'] = process.argv.slice(2);
const base = process.env.BASE_URL ?? 'http://localhost:4321';

const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL ?? 'msedge' });
const page = await browser.newPage({ viewport: { width: Number(width), height: 900 } });
await page.goto(base + path, { waitUntil: 'networkidle' });
await page.evaluate(async () => {
  await document.fonts.ready;
  for (let y = 0; y < document.body.scrollHeight; y += 600) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 80));
  }
  window.scrollTo(0, 0);
});
await page.waitForLoadState('networkidle');
await page.screenshot({ path: out, fullPage: true, animations: 'disabled' });
const errors = [];
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
await browser.close();
console.log(`saved ${out}`, errors.length ? errors : '');
