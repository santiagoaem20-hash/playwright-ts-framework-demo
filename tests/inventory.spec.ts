import { test, expect } from '../fixtures/test-fixtures';

const BACKPACK = 'sauce-labs-backpack';

test.describe('Inventory', () => {
  test('sorting by price low to high orders the products @smoke', async ({ loggedInInventory }) => {
    await loggedInInventory.sortBy('lohi');
    const prices = await loggedInInventory.getPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });

  test('adding a product updates the cart badge', async ({ loggedInInventory }) => {
    await loggedInInventory.addToCart(BACKPACK);
    await expect(loggedInInventory.cartBadge).toHaveText('1');
  });

  test('removing a product clears the cart badge', async ({ loggedInInventory }) => {
    await loggedInInventory.addToCart(BACKPACK);
    await loggedInInventory.removeFromCart(BACKPACK);
    await expect(loggedInInventory.cartBadge).toBeHidden();
  });
});
