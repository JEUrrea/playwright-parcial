import { randomUUID } from 'node:crypto';
import { test as base, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductPage';
import { ProductsPage } from '../pages/ProductsPage';

const REGISTER_URL = 'https://api.practicesoftwaretesting.com/users/register';

type User = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

type Fixtures = {
  user: User;
  login: void;
  productsPage: ProductsPage;
  productPage: ProductPage;
  cartPage: CartPage;
};

export const test = base.extend<Fixtures>({
  // Cada test registra su propio usuario: así los tests en paralelo no comparten
  // cuenta ni carrito. La API no permite que un cliente borre su cuenta, por eso
  // no hay limpieza después de use().
  user: async ({ request }, use) => {
    const id = randomUUID();
    const user: User = {
      firstName: 'Quality',
      lastName: 'Tester',
      email: `qa.${id}@example.com`,
      password: `Qa#${id}X`,
    };

    const response = await request.post(REGISTER_URL, {
      data: {
        first_name: user.firstName,
        last_name: user.lastName,
        dob: '1995-05-20',
        phone: '3000000000',
        email: user.email,
        password: user.password,
        address: {
          street: 'Calle Falsa',
          house_number: '10',
          city: 'Medellin',
          state: 'Antioquia',
          country: 'CO',
          postal_code: '050001',
        },
      },
    });
    expect(response.status(), await response.text()).toBe(201);

    await use(user);
  },

  // auto: true hace que se ejecute en todos los tests sin tener que pedirlo.
  login: [
    async ({ page, user }, use) => {
      const loginPage = new LoginPage(page);
      await loginPage.goto();
      await loginPage.login(user.email, user.password);
      await loginPage.expectLoggedInAs(`${user.firstName} ${user.lastName}`);
      await use();
    },
    { auto: true },
  ],

  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },

  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
});

export { expect };
