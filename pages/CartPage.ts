import type { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly productTitles: Locator;
  readonly total: Locator;

  constructor(private readonly page: Page) {
    this.productTitles = page.getByTestId('product-title');
    this.total = page.getByTestId('cart-total');
  }

  quantityOf(productName: string): Locator {
    return this.row(productName).getByTestId('product-quantity');
  }

  unitPriceOf(productName: string): Locator {
    return this.row(productName).getByTestId('product-price');
  }

  lineTotalOf(productName: string): Locator {
    return this.row(productName).getByTestId('line-price');
  }

  private row(productName: string): Locator {
    return this.page.getByRole('row').filter({
      has: this.page.getByTestId('product-title').filter({ hasText: productName }),
    });
  }
}
