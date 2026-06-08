import { test, expect } from "@playwright/test";

test.describe("OrangeHRM Login", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
    );
  });

  test("Login with valid credentials", async ({ page }) => {
    await page.getByPlaceholder("Username").fill("Admin");
    await page.getByPlaceholder("Password").fill("admin123");

    await page.getByRole("button", { name: "Login" }).click();

    //Asserstions
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.locator("h6")).toContainText("Dashboard");
  });

  test("login with invalid username", async ({ page }) => {
    await page.getByPlaceholder("Username").fill("nimda");
    await page.getByPlaceholder("Password").fill("admin123");
    await page.getByRole("button", { name: "Login" }).click();

    //Asserstions
    await expect(page.getByText("Invalid credentials")).toBeVisible();
  });

  test("login with invalid password", async ({ page }) => {
    await page.getByPlaceholder("Username").fill("Admin");
    await page.getByPlaceholder("Password").fill("wrongpassword");
    await page.getByRole("button", { name: "Login" }).click();

    //Assertions
    await expect(page.getByText("Invalid credentials")).toBeVisible();
  });

  test("TC-04 Empty Username", async ({ page }) => {
    await page.getByPlaceholder("Password").fill("admin123");

    await page.getByRole("button", { name: "Login" }).click();

    await expect(page.getByText("Required")).toBeVisible();
  });

  test("TC-05 Empty Password", async ({ page }) => {
    await page.getByPlaceholder("Username").fill("Admin");

    await page.getByRole("button", { name: "Login" }).click();

    await expect(page.getByText("Required")).toBeVisible();
  });
});
