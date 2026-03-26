import { test, expect } from '@playwright/test';

test('Home page loads correctly', async ({ page }) => {

  // Arrange
  await page.goto('/');

  // Act
  await page.getByRole('link', { name: /^Home$/i }).first().click();

  // Assert
  await expect(page).toHaveURL(/raider-test-site\.onrender\.com\/$/);
  await expect(page.getByRole('heading', { name: /featured products/i })).toBeVisible();

});

test('Apparel page loads correctly', async ({ page }) => {

  // Arrange
  await page.goto('/');

  // Act
  await page.getByRole('link', { name: /apparel/i }).first().click();

  // Assert
  await expect(page).toHaveURL(/category/);
  await expect(page.getByRole('heading', { name: /apparel/i })).toBeVisible();

});


test('Makeup page loads correctly', async ({ page }) => {
  // Arrange
  await page.goto('/');

  // Act
  await page.getByRole('link', { name: /makeup/i }).first().click();

  // Assert
  await expect(page).toHaveURL(/category/);
  await expect(page.getByRole('heading', { name: /makeup/i })).toBeVisible();
});

test('Skincare page loads correctly', async ({ page }) => {
  // Arrange
  await page.goto('/');

  // Act
  await page.getByRole('link', { name: /skincare/i }).first().click();

  // Assert
  await expect(page).toHaveURL(/category/);
  await expect(page.getByRole('heading', { name: /skincare/i })).toBeVisible();
});

test('Fragrance page loads correctly', async ({ page }) => {
  // Arrange
  await page.goto('/');

  // Act
  await page.getByRole('link', { name: /fragrance/i }).first().click();

  // Assert
  await expect(page).toHaveURL(/category/);
  await expect(page.getByRole('heading', { name: /fragrance/i })).toBeVisible();
});

test('Men page loads correctly', async ({ page }) => {
  // Arrange
  await page.goto('/');

  // Act
  await page.getByRole('link', { name: /^men$/i }).first().click();

  // Assert
  await expect(page).toHaveURL(/category/);
  await expect(page.getByRole('heading', { name: /^men$/i })).toBeVisible();
});

test('Hair Care page loads correctly', async ({ page }) => {
  // Arrange
  await page.goto('/');

  // Act
  await page.getByRole('link', { name: /hair care/i }).first().click();

  // Assert
  await expect(page).toHaveURL(/category/);
  await expect(page.getByRole('heading', { name: /hair care/i })).toBeVisible();
});

test('Books page loads correctly', async ({ page }) => {
  // Arrange
  await page.goto('/');

  // Act
  await page.getByRole('link', { name: /books/i }).first().click();

  // Assert
  await expect(page).toHaveURL(/category/);
  await expect(page.getByRole('heading', { name: /books/i })).toBeVisible();
});

