// npx playwright test tests/specs/Hregister.spec.ts --project=chromium --headed
import { test, expect } from "@playwright/test";
import { SignInPage } from "../pageobjects/SignInPage";
import { DATA } from "../config/data/signIn";
import { ENV } from "../config/data/url";
test("logout", async ({ page }) => {
  const signInPage = new SignInPage(page);
  await page.goto(ENV.BASE_URL);
  await signInPage.login({
    email: DATA.credential1.email,
    password: DATA.credential1.password,
  });
  await signInPage.logout();
  await expect(page.getByText("You have been logged out")).toBeVisible();
});
