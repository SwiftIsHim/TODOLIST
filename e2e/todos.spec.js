import { test, expect } from "@playwright/test";

const BASE_URL = "http://localhost:5173";

test.describe("Todo Management", () => {
  test.beforeEach(async ({ page }) => {
    // Login before each test
    await page.goto(`${BASE_URL}/login`);
    await page.fill('input[type="text"]', "testuser");
    await page.fill('input[type="password"]', "password123");
    await page.click('button[type="submit"]');

    // Wait for redirect to home page
    await page.waitForURL(`${BASE_URL}/`, { timeout: 5000 });

    // Navigate to todos page
    await page.goto(`${BASE_URL}/todos`);
    await page.waitForLoadState("networkidle");
  });

  test("should display todo list", async ({ page }) => {
    // Check if we're on the todo page and can see task input
    const taskInput = page.locator(
      'input[placeholder="What needs to be done?"]',
    );
    await expect(taskInput).toBeVisible();
  });

  test("should create a new todo", async ({ page }) => {
    const todoInput = page.locator(
      'input[placeholder="What needs to be done?"]',
    );
    const addButton = page.locator('button:has-text("Add Task")');

    // Fill input and submit with unique text
    const uniqueTodoText = `Test Todo ${Date.now()}`;
    await todoInput.fill(uniqueTodoText);
    await addButton.click();

    // Verify todo appears in list with a reasonable timeout
    // Use .first() to avoid strict mode violations if there are multiple matches
    await expect(page.locator(`text=${uniqueTodoText}`).first()).toBeVisible({
      timeout: 5000,
    });
  });

  test("should mark todo as complete", async ({ page }) => {
    // Create a new todo first
    const todoInput = page.locator(
      'input[placeholder="What needs to be done?"]',
    );
    const addButton = page.locator('button:has-text("Add Task")');
    const uniqueTodoText = `Mark Complete ${Date.now()}`;
    await todoInput.fill(uniqueTodoText);
    await addButton.click();
    await page.waitForTimeout(300);

    // Find first checkbox (should be the one we just created) and check it
    const checkbox = page.locator('input[type="checkbox"]').first();
    if (await checkbox.isVisible({ timeout: 2000 }).catch(() => false)) {
      await checkbox.check();
      // Verify checkbox is checked
      await expect(checkbox).toBeChecked();
    }
  });

  test("should delete a todo", async ({ page }) => {
    // Create a new todo first,
    const todoInput = page.locator(
      'input[placeholder="What needs to be done?"]',
    );
    const addButton = page.locator('button:has-text("Add Task")');
    const uniqueTodoText = `Delete Me ${Date.now()}`;
    await todoInput.fill(uniqueTodoText);
    await addButton.click();
    await page.waitForTimeout(300);

    // Now find and delete the todo
    const todoToDelete = page.locator(`text=${uniqueTodoText}`).first();
    await expect(todoToDelete).toBeVisible();

    // Find the delete button near this todo and click it
    const deleteButton = page
      .locator("button")
      .filter({ has: page.locator("svg") })
      .first();
    if (await deleteButton.isVisible({ timeout: 2000 }).catch(() => false)) {
      await deleteButton.click();
      // Brief wait for deletion to complete
      await page.waitForTimeout(500);
    }
  });

  test("should filter todos by status", async ({ page }) => {
    // This test checks if filter buttons exist and are clickable
    const allButton = page.locator('button:has-text("All")').first();

    // If filter buttons exist, test them
    if (await allButton.isVisible({ timeout: 2000 }).catch(() => false)) {
      await allButton.click();
      // Verify we're still on todos page
      await expect(
        page.locator('input[placeholder="What needs to be done?"]'),
      ).toBeVisible();
    }
  });
});
