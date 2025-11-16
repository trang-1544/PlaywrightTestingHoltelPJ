import { Page } from "@playwright/test";
import { BasePage } from "./BaseBase";
import { BUTTON_TEXT } from "../../utils/HelperAction";
import { TIME } from "../config/data/time";

export class SignInPage extends BasePage {
  // Locators
  readonly submitLoginBtn;
  readonly AccountBtn;
  readonly LoginBtn;
  readonly emailInput;
  readonly passwordInput;
  readonly LogoutBtn;
  readonly changePassBtn;
  /*readonly submitBtn;
  readonly logoutBtn;
  readonly loginTitle;
  readonly registerBtn;
  readonly emailLabel;
  readonly passwordLabel;
  readonly loginErrorMessage;
  */
  // constructor
  constructor(page: Page) {
    super(page);
    this.AccountBtn = page.getByRole("button", { name: "Account" });
    this.LoginBtn = page.locator(`//a[contains(text(),'Login')]`);
    this.LogoutBtn = page.getByRole("button", { name: "logout" });
    this.changePassBtn = page.getByRole("link", { name: "Change Password" });

    this.emailInput = page.locator(`#email`);
    this.passwordInput = page.locator(`#password`);
    this.submitLoginBtn = page.locator(`//button[@type ='submit']`);
  }
  // Method
  // Login
  async login({
    email,
    password,
  }: {
    email: string;
    password: string;
  }): Promise<void> {
    await this.click(this.AccountBtn);
    await this.click(this.LoginBtn);
    await this.fill(this.emailInput, email);
    await this.fill(this.passwordInput, password);
    await this.click(this.submitLoginBtn);
  }

  async logout(): Promise<void> {
    // 1. Click vào nút Đăng xuất
    await this.click(this.AccountBtn);
    await this.LogoutBtn.click(); // Giả định đây là Locator của nút Logout
  }
  async changePass(): Promise<void> {
    await this.click(this.AccountBtn);
    await this.click(this.changePassBtn);
  }
}
