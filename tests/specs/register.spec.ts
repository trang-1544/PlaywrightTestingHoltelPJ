// npx playwright test tests/b1.spec.ts --project=chromium --headed
// REGISTER
import { test, expect } from "@playwright/test";

test("Kiểm tra truy cập holtel", async ({ page }) => {
  await page.goto("http://localhost:5173");
  // await page.getByRole("link", { name: "lakeSide Hotel" }).click();
  await page.getByRole("button", { name: "Account" }).click();
  await page.getByText("Login").click();
  await page.getByText("Register").click();
  await page.getByRole("textbox", { name: "First Name" }).fill("trang");
  await page.getByRole("textbox", { name: "Last Name" }).fill("le");
  await page.getByRole("textbox", { name: "Email" }).fill("trang102@gmail.com");
  await page.getByRole("textbox", { name: "Password" }).fill("trang102");
  await page.getByRole("button", { name: "Register" }).click();
});
