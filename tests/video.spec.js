const { test, expect } = require('@playwright/test');

test('テスト動画を録画', async ({ page }) => {
  await page.goto(
    'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video',
    {
      waitUntil: 'domcontentloaded'
    }
  );

  await page.waitForTimeout(3000);

  const video = page.locator('video').first();

  await expect(video).toBeVisible();

  await video.evaluate((element) => {
    element.muted = true;
    return element.play();
  });

  await page.waitForTimeout(10000);

  await page.mouse.wheel(0, 500);

  await page.waitForTimeout(5000);
});
