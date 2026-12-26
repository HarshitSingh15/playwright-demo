import { test, expect } from '@playwright/test';

test('locator types on saucedemo', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText('Products')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Add to cart' })).toHaveCount(6);
});

test('click Add to cart for one specific product', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  const backpackCard = page
    .locator('[data-test="inventory-item"]')
    .filter({ hasText: 'Sauce Labs Backpack' });

  await backpackCard.getByRole('button', { name: 'Add to cart' }).click();

  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
});


test('pick one product by its link name', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

await page.locator('[data-test="item-0-title-link"]').click();
await expect(page.locator('[data-test="back-to-products"]')).toBeVisible();
await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Bike Light');
await expect(page.getByRole('button', { name: 'Add to cart' })).toHaveCount(1);
});

test('first, last and nth on the product list', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  const names = page.locator('[data-test="inventory-item-name"]');

  await expect(names).toHaveCount(6);
  await expect(names.first()).toHaveText('Sauce Labs Backpack');
  await expect(names.nth(1)).toHaveText('Sauce Labs Bike Light');
  await expect(names.last()).toHaveText('Test.allTheThings() T-Shirt (Red)');
});

test('dynamic locators with regex and partial attributes', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // 1. Regex on text: matches any product starting with "Sauce Labs"
  await expect(page.getByText(/^Sauce Labs/)).toHaveCount(5);

  // 2. Partial attribute: data-test STARTS WITH "add-to-cart"
  await expect(page.locator('[data-test^="add-to-cart"]')).toHaveCount(6);

  // 3. Partial attribute: data-test ENDS WITH "title-link"
await expect(page.locator('[data-test$="title-link"]')).toHaveCount(6);
  await expect(page.locator('[data-test^="add-to-cart"][data-test*="backpack"]')).toHaveCount(1);

  // 4. Partial attribute: data-test CONTAINS "backpack"
  // 4. Partial attribute: data-test CONTAINS "backpack"
  const matches = page.locator('[data-test*="backpack"]');
  console.log(await matches.evaluateAll(els => els.map(e => e.getAttribute('data-test'))));
  await expect(matches).toHaveCount(2);
});

  test('narrow a partial locator to one element', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // Way A: combine prefix and contains in one selector
  await expect(page.locator('[data-test^="add-to-cart"][data-test*="backpack"]')).toHaveCount(1);

  // Way B: scope to the product card, then use a role
  const card = page.locator('[data-test="inventory-item"]').filter({ hasText: 'Backpack' });
  await expect(card.getByRole('button', { name: 'Add to cart' })).toHaveCount(1);
});

test('find a table row by its content', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/tables');

  const row = page.locator('#table1 tbody tr').filter({ hasText: 'Conway' });

  await expect(row).toHaveCount(1);
  await expect(row.locator('td').nth(2)).toHaveText('tconway@earthlink.net');
  await row.getByRole('link', { name: 'edit' }).click();

  await expect(page).toHaveURL(/#edit/);
});

test('checkboxes and dropdown', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');

  const boxes = page.getByRole('checkbox');
  await boxes.first().check();
  await expect(boxes.first()).toBeChecked();
  await boxes.last().uncheck();
  await expect(boxes.last()).not.toBeChecked();

  await page.goto('https://the-internet.herokuapp.com/dropdown');
  await page.locator('#dropdown').selectOption('2');
  await expect(page.locator('#dropdown')).toHaveValue('2');
});

test('dialog and new tab', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  page.once('dialog', async dialog => {
    expect(dialog.message()).toContain('I am a JS Confirm');
    await dialog.accept();
  });
  await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
  await expect(page.locator('#result')).toHaveText('You clicked: Ok');

  await page.goto('https://the-internet.herokuapp.com/windows');
  const [newTab] = await Promise.all([
    page.context().waitForEvent('page'),
    page.getByRole('link', { name: 'Click Here' }).click(),
  ]);
  await expect(newTab.getByRole('heading')).toHaveText('New Window');
});

test('accept a popup', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  page.once('dialog', dialog => dialog.accept());

  await page.getByRole('button', { name: 'Click for JS Confirm' }).click();

  await expect(page.locator('#result')).toHaveText('You clicked: Ok');
});
test('open a new tab', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/windows');

  const [newTab] = await Promise.all([
    page.context().waitForEvent('page'),
    page.getByRole('link', { name: 'Click Here' }).click(),
  ]);

  await expect(newTab.getByRole('heading')).toHaveText('New Window');
});

test('hover to reveal text', async ({ page }) => {
await page.goto('https://the-internet.herokuapp.com/hovers', { waitUntil: 'domcontentloaded' });
  const firstUser = page.locator('.figure').first();

  await firstUser.hover();

  await expect(firstUser.getByText('name: user1')).toBeVisible();
});

test('type inside an iframe', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/iframe', { waitUntil: 'domcontentloaded' });

  const editor = page.frameLocator('#mce_0_ifr').locator('#tinymce');
  await expect(editor).toHaveText('Your content goes here.');
  await editor.fill('Hello from Playwright');

  await expect(editor).toHaveText('Hello from Playwright');
});

test('common assertions on login page', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  const username = page.getByPlaceholder('Username');
  const loginButton = page.getByRole('button', { name: 'Login' });
  const error = page.locator('[data-test="error"]');

  await expect(loginButton).toBeVisible();
  await expect(loginButton).toBeEnabled();
  await expect(username).toBeEmpty();
  await expect(error).not.toBeVisible();

  await username.fill('standard_user');
  await expect(username).toHaveValue('standard_user');

  await loginButton.click();
  await expect(error).toContainText('Password is required');
});

test('soft assertions and timeout', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect.soft(page.locator('[data-test="title"]')).toHaveText('Products');
  await expect.soft(page.locator('[data-test="inventory-item"]')).toHaveCount(6);
  await expect.soft(page.locator('[data-test="shopping-cart-badge"]')).not.toBeVisible();

  await expect(page.locator('[data-test="inventory-list"]')).toBeVisible({ timeout: 10000 });
});

test('wait for a network response', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1', { waitUntil: 'domcontentloaded' });

  await page.getByRole('button', { name: 'Start' }).click();

  await expect(page.locator('#finish')).toHaveText('Hello World!', { timeout: 10000 });
});

test('listen for a response with a click', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');

  const [response] = await Promise.all([
    page.waitForResponse(res => res.url().includes('saucedemo.com') && res.request().method() === 'GET'),
    page.getByRole('button', { name: 'Login' }).click(),
  ]);

  console.log(response.status(), response.url());
  await expect(page).toHaveURL(/inventory/);
});