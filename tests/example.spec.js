// tests/example.spec.js
import { test, expect } from '@playwright/test';

const BASE = 'https://the-internet.herokuapp.com';

test.describe('Login en The Internet', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE}/login`);
  });

  test('Login válido (tomsmith / SuperSecretPassword!)', async ({ page }) => {
    await page.fill('#username', 'tomsmith');
    await page.fill('#password', 'SuperSecretPassword!');
    await page.click('button[type="submit"]');

    await expect(page).toHaveURL(/\/secure\/?$/);
    await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
  });

  test('Login inválido (password incorrecta)', async ({ page }) => {
    await page.fill('#username', 'tomsmith');
    await page.fill('#password', 'wrongpassword');
    await page.click('button[type="submit"]');

    await expect(page).toHaveURL(/\/login\/?$/);
    await expect(page.locator('#flash')).toContainText('Your password is invalid!');
  });

  test('Logout tras login válido', async ({ page }) => {
    await page.fill('#username', 'tomsmith');
    await page.fill('#password', 'SuperSecretPassword!');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/\/secure\/?$/);

    await page.click('a[href="/logout"]');
    await expect(page).toHaveURL(/\/login\/?$/);
    await expect(page.locator('#flash')).toContainText('You logged out of the secure area!');
  });
});
