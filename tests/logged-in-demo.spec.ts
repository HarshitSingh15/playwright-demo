import { test, expect } from '../fixtures/fixtures';

test('add a product when already logged in', async ({ loggedInInventory }) => {
  await expect(loggedInInventory.title).toHaveText('Products');

  await loggedInInventory.addToCart('Sauce Labs Bike Light');
  await expect(loggedInInventory.cartBadge).toHaveText('1');
});