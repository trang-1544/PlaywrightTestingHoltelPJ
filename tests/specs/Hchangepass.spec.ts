import { test, expect } from "@playwright/test";
import { SignInPage } from "../pageobjects/SignInPage";
import { DATA } from "../config/data/signIn";
import { ENV } from "../config/data/url";
test("Đổi MK ", async ({ page }) => {
  const signInPage = new SignInPage(page);
  await page.goto(ENV.BASE_URL);
  await signInPage.login({
    email: DATA.credential1.email,
    password: DATA.credential1.password,
  });
  await signInPage.changePass();
  await expect(page).toHaveURL(/change-password/);
});
