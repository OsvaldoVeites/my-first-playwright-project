
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { testData } from '../data';

test('user can log in successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();

  await loginPage.login(
    testData.validUser.username,
    testData.validUser.password
  );

  await page.getByText('My Account').click();

  await expect(page).toHaveURL(/my-account/);
  await expect(page.getByText('Congratz, you are logged in!')).toBeVisible();
  await expect(page.getByText('Welcome back, admin@becomeqa.com')).toBeVisible();
  await expect(page.getByText('Log Out')).toBeVisible();
});


test('user cannot log in with invalid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();

  await loginPage.login(
    testData.invalidUser.username,
    testData.invalidUser.password
  );

  await expect(page).not.toHaveURL(/my-account/);

  await expect(
    page.getByText('Welcome back, wrong@email.com')
  ).not.toBeVisible();

  await expect(
    page.getByText('Log Out')
  ).not.toBeVisible();
});
 

test('user cannot log in with empty credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();
  await loginPage.submitEmptyLogin();
  await loginPage.expectEmptyFieldErrors();
});

for (const scenario of testData.loginScenarios) {
  test(`login fails with ${scenario.description}`, async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login(
      scenario.username,
      scenario.password
    );

    await expect(page.getByText('Log Out')).not.toBeVisible();
  });
 }
