
import { test, expect } from '@playwright/test';

test('check if website loads', async ({ page }) => {
  page.on('requestfailed', request => {
    console.log('REQUEST FAILED:', request.url());
    console.log('ERROR:', request.failure()?.errorText);
  });

  page.on('pageerror', error => {
    console.log('PAGE ERROR:', error.message);
  });

  const response = await page.goto('https://lab.becomeqa.com', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  console.log('HTTP STATUS:', response?.status());
  console.log('URL:', page.url());
  console.log('TITLE:', await page.title());
  console.log('BODY:', await page.locator('body').innerText());
console.log('LOGIN BUTTONS:', await page.getByRole('button', { name: 'Login' }).count());

  await page.screenshot({
    path: 'check-page.png',
    fullPage: true
  });

  await expect(page.locator('body')).toBeVisible();
});
