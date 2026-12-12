import type { Locator, Page } from '@playwright/test';

export class ProductsPage {
  constructor(private readonly page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async openProduct(name: string): Promise<void> {
    await this.productName(name).click();
  }

  private productName(name: string): Locator {
    // exact evita abrir "Claw Hammer" cuando se pide "Hammer".
    return this.page.getByTestId('product-name').and(this.page.getByText(name, { exact: true }));
  }
}
