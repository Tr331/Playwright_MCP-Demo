import { test, expect } from '@playwright/test';

// Helper function to perform login
async function login(page, username: string, password: string) {
  await page.goto('https://practicetestautomation.com/practice-test-login/');
  await page.getByRole('textbox', { name: 'Username' }).fill(username);
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'Submit' }).click();
}

test.describe('Practice Test Automation Login Scenarios (Playwright MCP)', () => {
  test('Positive: Login with valid credentials', async ({ page }) => {
    // Manually verified: student / Password123 is valid
    await login(page, 'student', 'Password123');
    await expect(page).toHaveURL(/.*logged-in-successfully/);
    await expect(page.getByRole('heading', { name: 'Logged In Successfully' })).toBeVisible();
    await expect(page.getByText(/Congratulations.*successfully logged in/i)).toBeVisible();
    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
  });

  test('Negative: Login with invalid username', async ({ page }) => {
    // Manually verified: incorrectUser / Password123 shows username error
    await login(page, 'incorrectUser', 'Password123');
    await expect(page).toHaveURL('https://practicetestautomation.com/practice-test-login/');
    // Use a more specific locator to avoid strict mode violation
    await expect(page.locator('#error')).toHaveText('Your username is invalid!');
    await expect(page.locator('#error')).toBeVisible();
  });

  test('Negative: Login with invalid password', async ({ page }) => {
    // Manually verified: student / incorrectPassword shows password error
    await login(page, 'student', 'incorrectPassword');
    await expect(page).toHaveURL('https://practicetestautomation.com/practice-test-login/');
    // Use a more specific locator to avoid strict mode violation
    await expect(page.locator('#error')).toHaveText('Your password is invalid!');
    await expect(page.locator('#error')).toBeVisible();
  });
});
