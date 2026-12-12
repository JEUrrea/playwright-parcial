import type { Locator, Page } from '@playwright/test';

export class ProductPage {
  readonly name: Locator;
  readonly quantityInput: Locator;
  readonly cartCount: Locator;
  private readonly unitPrice: Locator;
  private readonly addToCartButton: Locator;
  private readonly cartLink: Locator;

  constructor(private readonly page: Page) {
    this.name = page.getByTestId('product-name');
    this.quantityInput = page.getByTestId('quantity');
    this.unitPrice = page.getByTestId('unit-price');
    this.addToCartButton = page.getByTestId('add-to-cart');
    this.cartCount = page.getByTestId('cart-quantity');
    this.cartLink = page.getByTestId('nav-cart');
  }

  notification(message: string): Locator {
    return this.page.getByRole('alert').filter({ hasText: message });
  }

  async getUnitPrice(): Promise<number> {
    return Number(await this.unitPrice.innerText());
  }

  async setQuantity(quantity: number): Promise<void> {
    await this.quantityInput.fill(String(quantity));
    // La aplicación valida el límite cuando el campo pierde el foco.
    await this.quantityInput.blur();
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
