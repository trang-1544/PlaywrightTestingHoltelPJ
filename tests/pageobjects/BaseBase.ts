import { expect, Locator, Page } from "@playwright/test";

const DEFAULT_TIMEOUT = 60_000;

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Trả về Locator (nếu đưa string thì tạo locator)
  private el(target: string | Locator): Locator {
    return typeof target === "string" ? this.page.locator(target) : target;
  }

  // Đi đến URL bất kỳ
  async goto(url: string) {
    await this.page.goto(url);
  }

  // Chờ element xuất hiện và ổn định
  async waitVisible(target: string | Locator, timeout = DEFAULT_TIMEOUT) {
    const locator = this.el(target);
    await expect(locator).toBeVisible({ timeout });
    await this.page.waitForTimeout(100); // chờ ổn định
  }

  // Click an toàn
  async click(target: string | Locator, timeout = DEFAULT_TIMEOUT) {
    const locator = this.el(target);
    await this.waitVisible(locator, timeout);
    await locator.click();
  }

  // Điền text
  async fill(
    target: string | Locator,
    value: string,
    timeout = DEFAULT_TIMEOUT
  ) {
    const locator = this.el(target);
    await this.waitVisible(locator, timeout);
    await locator.fill(value);
  }

  // Chọn option trong select
  async select(
    target: string | Locator,
    optionValue: string,
    timeout = DEFAULT_TIMEOUT
  ) {
    const locator = this.el(target);
    await this.waitVisible(locator, timeout);
    await locator.selectOption(optionValue);
  }

  // Kiểm tra text trong element
  async expectText(
    target: string | Locator,
    expected: string,
    timeout = DEFAULT_TIMEOUT
  ) {
    const locator = this.el(target);
    await this.waitVisible(locator, timeout);
    await expect(locator).toContainText(expected, { timeout });
  }

  // Double click
  async doubleClick(target: string | Locator, timeout = DEFAULT_TIMEOUT) {
    const locator = this.el(target);
    await this.waitVisible(locator, timeout);
    await locator.dblclick();
  }

  // Chờ element biến mất
  async waitHidden(target: string | Locator, timeout = DEFAULT_TIMEOUT) {
    const locator = this.el(target);
    await expect(locator).not.toBeVisible({ timeout });
  }

  // Check checkbox
  async check(target: string | Locator, timeout = DEFAULT_TIMEOUT) {
    const locator = this.el(target);
    await this.waitVisible(locator, timeout);
    await locator.check();
  }

  // Uncheck checkbox
  async uncheck(target: string | Locator, timeout = DEFAULT_TIMEOUT) {
    const locator = this.el(target);
    await this.waitVisible(locator, timeout);
    await locator.uncheck();
  }

  // Kiểm tra URL có chứa text
  async expectUrlContains(text: string) {
    await expect(this.page).toHaveURL(new RegExp(text));
  }
}
