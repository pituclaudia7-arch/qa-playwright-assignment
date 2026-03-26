import {test,expect} from '@playwright/test';

test('valid login', async ({page}) => {

   //Arrange
   await page.goto('/');
   await page.getByRole('link', {name: /login/i }).first().click();

   //Act
   await page.getByLabel('Login name').fill('aguspe');
   await page.getByLabel('Password').fill('12341234');
   await page.getByRole('button', {name: /login/i}).click();


  // Assert
  await expect(page).not.toHaveURL(/login/i);
});

test('Invalid password', async ({ page }) => {
  // Arrange
  await page.goto('/');
  await page.getByRole('link', { name: /login/i }).first().click();

  // Act
  await page.getByLabel('Login name').fill('aguspe');
  await page.getByLabel('Password').fill('wrongpassword');
  await page.getByRole('button', { name: /^login$/i }).click();

  // Assert
  await expect(page).toHaveURL(/login/i);
  await expect(page.getByText(/error|incorrect|invalid/i)).toBeVisible();
});

test('Empty username', async ({ page }) => {
  // Arrange
  await page.goto('/');
  await page.getByRole('link', { name: /login/i }).first().click();

  // Act
  await page.getByLabel('Password').fill('12341234');
  await page.getByRole('button', { name: /^login$/i }).click();

  // Assert
  await expect(page.locator('#loginFrm_loginname')).toHaveAttribute('required', '');
  await expect(page).toHaveURL(/login/i);
});

test('Empty password', async ({ page }) => {
  // Arrange
  await page.goto('/');
  await page.getByRole('link', { name: /login/i }).first().click();

  // Act
  await page.getByLabel('Login name').fill('aguspe');
  await page.getByRole('button', { name: /^login$/i }).click();

  // Assert
  await expect(page.locator('#loginFrm_password')).toHaveAttribute('required', '');
  await expect(page).toHaveURL(/login/i);
});

