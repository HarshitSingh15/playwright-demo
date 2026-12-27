import { test, expect } from '../fixtures/fixtures';

test('added item appears in the cart', async ({ loggedInInventory, cartPage }) => {
  await expect(loggedInInventory.title).toHaveText('Products');
  await loggedInInventory.addToCart('Sauce Labs Backpack');
  await expect(loggedInInventory.cartBadge).toHaveText('1');

  await loggedInInventory.cartLink.click();
  await expect(cartPage.title).toHaveText('Your Cart');
  await expect(cartPage.items).toHaveText('Sauce Labs Backpack');
});