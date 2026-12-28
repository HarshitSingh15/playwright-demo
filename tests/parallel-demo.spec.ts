import { test, expect } from '@playwright/test';

test.describe.configure({ mode: 'parallel' });

for (const user of ['standard_user', 'problem_user', 'performance_glitch_user']) {
  test(`login works for ${user}`, async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill(user);
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory/);
  });
}

test.describe('ordered steps', () => {
  test.describe.configure({ mode: 'serial' });

  let cartCount = 0;

  test('step 1: start with empty cart', async () => {
    expect(cartCount).toBe(0);
    cartCount = 1;
  });

  test('step 2: sees the update from step 1', async () => {
    expect(cartCount).toBe(1);
  });
});