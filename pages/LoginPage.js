import { BasePage } from "./BasePage";
import { LoginPageLocators } from "../locators/login.locators";

export class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.locators = new LoginPageLocators(page);
  }

  async login(username, password) {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.click(this.locators.loginButton);
  }

  async fillUsername(username) {
    await this.fill(this.locators.usernameInput, username);
  }

  async fillPassword(password) {
    await this.fill(this.locators.passwordInput, password);
  }

  async getErrorMessage() {
    return await this.locators.errorMessage.textContent();
  }

  async getUsernameInput() {
    return await this.locators.usernameInput.inputValue();
  }

  async getPasswordInput() {
    return await this.locators.passwordInput.inputValue();
  }
}
