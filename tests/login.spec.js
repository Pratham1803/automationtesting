import {  expect } from "@playwright/test";
import users from "../data/user.json";
import { LoginPage } from "../pages/LoginPage";
import { test } from "../fixtures/testFixtures";

test("Login with valid credentials", async ({ loginPage }) => {
  await loginPage.login(users.username, users.password);
  // Add assertions to verify successful login
  await expect(loginPage.page).toHaveURL(/inventory.html/); // Example assertion
});

test("Login with invalid credentials", async ({ loginPage }) => {
  await loginPage.login(users.invalidUsername, users.invalidPassword);
  // Add assertions to verify login failure
  await expect(loginPage.locators.errorMessage).toBeVisible();
});

test("Login with empty credentials", async ({ loginPage }) => {
  await loginPage.login("", "");
    // Add assertions to verify login failure
    await expect(loginPage.locators.errorMessage).toBeVisible();
});

test("Login with valid username and empty password", async ({ loginPage }) => {
    await loginPage.login(users.username, "");
    // Add assertions to verify login failure
    await expect(loginPage.locators.errorMessage).toBeVisible();
});

test("Login with empty username and valid password", async ({ loginPage }) => {
    await loginPage.login("", users.password);
    // Add assertions to verify login failure
    await expect(loginPage.locators.errorMessage).toBeVisible();
});

test("Login with valid username and invalid password", async ({ loginPage }) => {
    await loginPage.login(users.username, users.invalidPassword);
    // Add assertions to verify login failure
    await expect(loginPage.locators.errorMessage).toBeVisible();
});

test("Login with invalid username and valid password", async ({ loginPage }) => {
    await loginPage.login(users.invalidUsername, users.password);
    // Add assertions to verify login failure
    await expect(loginPage.locators.errorMessage).toBeVisible();
});

test("Validate the header text on the login page", async ({ loginPage }) => {
    const headerText = await loginPage.page.locator('.login_logo').textContent();
    expect(headerText).toBe('Swag Labs');
});

test("Validate the login button text on the login page", async ({ loginPage }) => {
    const loginButtonText = await loginPage.page.locator('#login-button').inputValue();
    await expect(loginButtonText).toBe('Login');
});

test("Validate the username input placeholder on the login page", async ({ loginPage }) => {
    const usernamePlaceholder = await loginPage.page.locator('#user-name').getAttribute('placeholder');
    await expect(usernamePlaceholder).toBe('Username');
});

test("Validate the password input placeholder on the login page", async ({ loginPage }) => {
    const passwordPlaceholder = await loginPage.page.locator('#password').getAttribute('placeholder');
    await expect(passwordPlaceholder).toBe('Password');
});

test("Validate input in username field", async ({ loginPage }) => {    
    await loginPage.fillUsername('testuser');    
    const inputValue = await loginPage.getUsernameInput();
    expect(inputValue).toBe('testuser');
});

test("Validate input in password field", async ({ loginPage }) => {
    await loginPage.fillPassword('testpassword');
    const inputValue = await loginPage.getPasswordInput();
    expect(inputValue).toBe('testpassword');
});