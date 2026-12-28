import { test, expect } from '@playwright/test';

test('API call and UI check in one test', async ({ page, request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users/1');
  expect(response.status()).toBe(200);
  const user = await response.json();

  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  console.log('API gave us user:', user.name);
});