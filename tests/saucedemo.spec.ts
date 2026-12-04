import { test, expect } from '@playwright/test';

test('user can log in, add an item and see it in the cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await expect(page).toHaveURL(/inventory/);

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

  await page.locator('[data-test="shopping-cart-link"]').click();
 await expect(page.locator('[data-test="title"]')).toHaveText('Your Cart');
await expect(
  page.locator('[data-test="cart-list"] [data-test="inventory-item-name"]')
).toHaveText('Sauce Labs Backpack');
});