import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const baseURL = process.env.PORTFOLIO_TEST_URL ?? 'http://127.0.0.1:4173';
const browser = await chromium.launch();

try {
  const page = await browser.newPage({
    baseURL,
    viewport: { width: 375, height: 812 },
    reducedMotion: 'reduce'
  });

  for (const path of ['/', '/projects/math-assistant/', '/projects/hub-da-web/']) {
    const response = await page.goto(path);
    assert.ok(response?.ok(), 'Could not load ' + path);
    const fits = await page.evaluate(() =>
      document.documentElement.scrollWidth <= document.documentElement.clientWidth
    );
    assert.ok(fits, 'Horizontal overflow at 375px on ' + path);
  }

  const preview = page.locator('.product-screenshot img');
  await preview.scrollIntoViewIfNeeded();
  assert.ok(await preview.evaluate(async image => {
    await image.decode();
    return image.naturalWidth > 0;
  }), 'The Hub da Web screenshot did not load');

  await page.goto('/');
  assert.equal(await page.locator('.hero-copy').evaluate(
    element => getComputedStyle(element).animationName
  ), 'none');
  assert.equal(await page.evaluate(
    () => getComputedStyle(document.documentElement).scrollBehavior
  ), 'auto');

  await page.keyboard.press('Tab');
  assert.equal(await page.locator(':focus').textContent(), 'Skip to content');
  await page.keyboard.press('Enter');
  await page.waitForURL('**/#main');
  await page.keyboard.press('Tab');
  assert.equal(await page.locator(':focus').getAttribute('href'), '#projects');
  await page.keyboard.press('Enter');
  await page.waitForURL('**/#projects');

  console.log('Mobile layout, image loading, reduced motion and keyboard checks passed.');
} finally {
  await browser.close();
}
