import { test, expect } from '@playwright/test';

test('mock an API reply', async ({ page }) => {
  await page.route('**/api/fake-users', route =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([{ name: 'Mock User' }]),
    })
  );

  await page.goto('https://www.saucedemo.com/');

  const result = await page.evaluate(async () => {
    const res = await fetch('/api/fake-users');
    return res.json();
  });

  expect(result).toEqual([{ name: 'Mock User' }]);
});

test('block images to speed up a page', async ({ page }) => {
  await page.route('**/*.{png,jpg,jpeg}', route => route.abort());

  await page.goto('https://www.saucedemo.com/');
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});