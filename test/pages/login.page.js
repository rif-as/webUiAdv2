//const {Until} = require("selenium-webdriver");
const loginLocators = require("../locators/login.locator");
const assert = require("assert");

class LoginPage {
    constructor(driver) {
        this.driver = driver;
    }
    async openBrowser() {
        await this.driver.get(loginLocators.url);
        await this.driver.wait(async () => {
            const url = await this.driver.getCurrentUrl();
            return url === loginLocators.url;
        }, 3000).catch(() => {
        });
    }

    async inputUsername(username) {
        const usernameInput = await this.driver.findElement(loginLocators.selectors.usernameInput);
        await usernameInput.sendKeys(username);
    }

    async inputPassword(password) {
        const passwordInput = await this.driver.findElement(loginLocators.selectors.passwordInput);
        await passwordInput.sendKeys(password);
    }

    async clickLoginButton() {
        const loginButton = await this.driver.findElement(loginLocators.selectors.loginButton);
        await loginButton.click();
    }

    async isShoppingCartDisplayed() {
        const shoppingCart = await this.driver.findElement(loginLocators.selectors.shoppingCart);
        return shoppingCart.isDisplayed();
    }

    async getErrorMessage() {
         await this.driver.findElement(loginLocators.selectors.errorMessage), 5000;

         const errorMessage = await this.driver.getTitle();

         assert.strictEqual(errorMessage, "Epic sadface: Username and password do not match any user in this service");
    }
}

module.exports = LoginPage;