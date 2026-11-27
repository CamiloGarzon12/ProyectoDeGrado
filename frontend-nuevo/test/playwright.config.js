const { test, expect } = require('@playwright/test');

test('abrir pagina', async ({ page }) => {
  await page.goto('http://localhost:3000');

  await expect(page).toHaveTitle(/React/);
});