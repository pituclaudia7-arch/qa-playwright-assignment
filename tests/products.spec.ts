import { test, expect } from '@playwright/test';

test('User can open a product from a category and see product details', async ({ page }) => {
  // Arrange
  await page.goto('/');

  // Act
  await page.getByRole('link', { name: /^Makeup$/i }).click();
  await page.getByRole('link', { name: /Skinsheen Bronzer Stick/i }).click();

  // Assert
  await expect(page).toHaveURL(/product/i);
  await expect(page.getByRole('heading', { name: /Skinsheen Bronzer Stick/i })).toBeVisible();
  await expect(page.getByText('$')).toBeVisible();
});
