import { test, expect } from "@playwright/test";

const BASE_URL = "http://localhost:5173";

test.describe("Authentication Flow", () => {
  test("should register a new user", async ({ page }) => {
    await page.goto(`${BASE_URL}/register`);

    const username = `user-${Date.now()}`;

    // Fill registration form
    await page.fill('input[type="text"]', username);
    const passwordInputs = page.locator('input[type="password"]');
    await passwordInputs.first().fill("Password123");
    await passwordInputs.last().fill("Password123"); // Confirm password field

    // Submit form
    await page.click('button[type="submit"]');

    // Wait for navigation to home page (/) after successful registration
    await page.waitForURL(`${BASE_URL}/`, { timeout: 5000 });
    await expect(page).toHaveURL(`${BASE_URL}/`);
  });

  test("should login with valid credentials", async ({ page }) => {
    await page.goto(`${BASE_URL}/login`);

    // Fill login form
    await page.fill('input[type="text"]', "testuser");
    await page.fill('input[type="password"]', "password123");

    // Submit form
    await page.click('button[type="submit"]');

    // Should redirect to home page after successful login
    await page.waitForURL(`${BASE_URL}/`, { timeout: 5000 });
    await expect(page).toHaveURL(`${BASE_URL}/`);
  });

  test("should show error on invalid credentials", async ({ page }) => {
    await page.goto(`${BASE_URL}/login`);

    // Fill with wrong credentials
    await page.fill('input[type="text"]', "nonexistentuser");
    await page.fill('input[type="password"]', "wrongpassword");

    // Submit form
    await page.click('button[type="submit"]');

    // Should show error message or stay on login page
    const errorMsg = page.locator("text=/invalid|error|incorrect/i");
    await expect(errorMsg)
      .toBeVisible({ timeout: 5000 })
      .catch(() => {
        // If no error message, check we're still on login page
        return expect(page).toHaveURL(`${BASE_URL}/login`);
      });
  });

  test("should prevent access to protected routes without login", async ({
    page,
  }) => {
    // Try to access todos page directly without login
    await page.goto(`${BASE_URL}/todos`);

    // Should redirect to login page
    await expect(page).toHaveURL(`${BASE_URL}/login`);
  });
});
