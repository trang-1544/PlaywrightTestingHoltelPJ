// npx playwright test tests/specs/Hlogin.spec.ts --project=chromium --headed
import { test, expect } from "@playwright/test";
import { SignInPage } from "../pageobjects/SignInPage"; // thu muc con level 1
import { DATA } from "../config/data/signIn";
import { ENV } from "../config/data/url";

test("Login thành công", async ({ page }) => {
  const signInPage = new SignInPage(page);

  await page.goto(ENV.BASE_URL);

  await signInPage.login({
    email: DATA.credential1.email,
    password: DATA.credential1.password,
  });
  await expect(page.getByText("You are logged-In")).toBeVisible();
});
