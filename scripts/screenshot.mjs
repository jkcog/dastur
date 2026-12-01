import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const BASE = 'http://localhost:5183/dastur/';
const OUT = new URL('../screenshots/', import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 420, height: 820 }, deviceScaleFactor: 2 });

await page.goto(BASE);
await page.waitForSelector('.topic-card');
await page.screenshot({ path: `${OUT}topic-list.png` });

await page.click('text=The Ezāfe Construction');
await page.waitForSelector('.topic-learn');
await page.screenshot({ path: `${OUT}lesson.png` });

await page.click('text=/Drill \\(/');
await page.waitForSelector('.drill');
await page.screenshot({ path: `${OUT}drill.png` });

// Answer it wrong on purpose if it's a fill drill, to show feedback; else
// just pick the first choice - either way we want the feedback state.
const input = await page.$('.fill-input');
if (input) {
  await input.fill('wrong-answer');
} else {
  await page.click('.mcq-choice');
}
await page.click('text=Check');
await page.waitForSelector('.drill-feedback');
await page.screenshot({ path: `${OUT}drill-feedback.png` });

await browser.close();
console.log('done');
