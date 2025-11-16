import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

test("Login thành công", async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.login(
    "http://localhost:5173/login",
    "linda123@gmail.com",
    "1234567"
  );

  await expect(page.getByText("Welcome")).toBeVisible();
});
