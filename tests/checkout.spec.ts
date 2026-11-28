import { test, expect } from '../fixtures/test-fixtures';
import { checkoutInfo } from '../data/users';

test.describe('Checkout', () => {
  test('user can complete a purchase end to end @smoke', async ({
    loggedInInventory,
    cartPage,
    checkoutPage,
  }) => {
    await loggedInInventory.addToCart('sauce-labs-backpack');
    await loggedInInventory.addToCart('sauce-labs-bike-light');
    await loggedInInventory.openCart();

    await cartPage.expectItemCount(2);
    await cartPage.checkout();

    await checkoutPage.fillInfo(checkoutInfo);
    await checkoutPage.finish();
    await checkoutPage.expectOrderComplete();
  });

  test('checkout requires a first name', async ({ loggedInInventory, cartPage, checkoutPage }) => {
    await loggedInInventory.addToCart('sauce-labs-backpack');
    await loggedInInventory.openCart();
    await cartPage.checkout();

    await checkoutPage.fillInfo({ firstName: '', lastName: 'Espinal', postalCode: '050001' });
    await expect(checkoutPage.error).toContainText('First Name is required');
  });
});
