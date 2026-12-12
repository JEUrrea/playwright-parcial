import { expect, test } from '../fixtures/test';

const ADDED_MESSAGE = 'Product added to shopping cart.';

const toCurrency = (amount: number): string => `$${amount.toFixed(2)}`;

test.describe('HU-07: gestionar el carrito', () => {
  // Automatiza el caso CP-04
  test('CP-04: el carrito muestra el precio de cada producto y el total de la compra', async ({
    productsPage,
    productPage,
    cartPage,
  }) => {
    const items = [
      { name: 'Combination Pliers', quantity: 1 },
      { name: 'Bolt Cutters', quantity: 3 },
    ];
    let expectedCount = 0;
    let expectedTotal = 0;
    const prices = new Map<string, number>();

    for (const { name, quantity } of items) {
      await productsPage.goto();
      await productsPage.openProduct(name);
      await expect(productPage.name).toHaveText(name);

      const price = await productPage.getUnitPrice();
      prices.set(name, price);
      expectedCount += quantity;
      expectedTotal += price * quantity;

      await productPage.setQuantity(quantity);
      await productPage.addToCart();
      await expect(productPage.notification(ADDED_MESSAGE)).toBeVisible();
      await expect(productPage.cartCount).toHaveText(String(expectedCount));
    }

    await productPage.openCart();

    await expect(cartPage.productTitles).toHaveCount(items.length);
    for (const { name, quantity } of items) {
      const price = prices.get(name)!;
      await expect(cartPage.quantityOf(name)).toHaveValue(String(quantity));
      await expect(cartPage.unitPriceOf(name)).toHaveText(toCurrency(price));
      await expect(cartPage.lineTotalOf(name)).toHaveText(toCurrency(price * quantity));
    }
    await expect(cartPage.total).toHaveText(toCurrency(expectedTotal));
  });

  // Automatiza el caso CP-07
  test('CP-07: la cantidad de un producto no puede superar el límite de 99', async ({
    productsPage,
    productPage,
    cartPage,
  }) => {
    const productName = 'Combination Pliers';

    await productsPage.goto();
    await productsPage.openProduct(productName);
    await expect(productPage.name).toHaveText(productName);

    await productPage.setQuantity(100);
    await expect(productPage.notification('You can order at most 99 of this product.')).toBeVisible();
    await expect(productPage.quantityInput).toHaveValue('99');

    await productPage.addToCart();
    await expect(productPage.notification(ADDED_MESSAGE)).toBeVisible();
    await expect(productPage.cartCount).toHaveText('99');

    await productPage.openCart();
    await expect(cartPage.quantityOf(productName)).toHaveValue('99');
  });
});
