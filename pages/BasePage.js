export class BasePage {
  constructor(page) {
    this.page = page;
    // this.page.fullscreen(); // Set the page to fullscreen mode
  }

  // Navigation
  async goto(url = "") {
    await this.page.goto(url);
  }

  async reload() {
    await this.page.reload();
  }

  async goBack() {
    await this.page.goBack();
  }

  async goForward() {
    await this.page.goForward();
  }

  // Browser information
  async getTitle() {
    return await this.page.title();
  }

  async getUrl() {
    return await this.page.url();
  }

  // Synchronization
  async waitForPageLoad() {
    return await this.page.waitForLoadState("load");
  }

  async waitForNetworkIdle() {
    return await this.page.waitForNetworkIdle();
  }

  // Element interactions
  async click(locator) {
    await locator.click();
  }

  async fill(locator, value) {
    await locator.fill(value);
  }

  async type(locator, value) {
    await locator.type(value);
  }

  // Generic utilities
  async takeScreenshot(name) {
    return await this.page.screenshot({ path: `${name}.png` });
  }

  async pressKey(key) {
    return await this.page.keyboard.press(key);
  }

  async scrollToTop() {
    return await this.page.evaluate(() => window.scrollTo(0, 0));
  }

  async scrollToBottom() {
    return await this.page.evaluate(() =>
      window.scrollTo(0, document.body.scrollHeight),
    );
  }
}
