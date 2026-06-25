import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/Login.js';

test('Login - applicant (manual captcha)', async ({ page }) => {
  const login = new LoginPage(page);
  await login.gotoLoginPage();

  // Wait for page ready, then fill credentials
  await page.waitForLoadState('networkidle');
  await page.locator(login.userInput).fill('Rushi005');
  await page.locator(login.passwordInput).fill('Password@123');

  // Click captcha input so tester can solve it manually (keeps test deterministic)
  await page.locator(login.captcha).click();
  // pause to allow manual captcha entry; adjust as needed for your environment
  await page.waitForTimeout(15000);

  await page.locator(login.loginbutton).click();
  await page.waitForLoadState('networkidle');

  // Basic assertion: URL should change after successful login
  await expect(page).not.toHaveURL('https://testhms.mahaitgov.in');
});


