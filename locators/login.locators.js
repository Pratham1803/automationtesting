export class LoginPageLocators {
  constructor(page) {
    this.page = page;

    this.header = page.locator(".login_logo");    

    this.usernameInput = page.locator("#user-name");
    this.passwordInput = page.locator("#password");
    this.loginButton = page.locator("#login-button");
    this.errorMessage = page.locator('//*[@id="login_button_container"]/div/form/div[3]/h3');
  }
}
