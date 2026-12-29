const {By} =require("selenium-webdriver");

const LoginLocators = {
    url: "https://www.saucedemo.com",

    selectors:{
    usernameInput   : By.id("user-name"),
    passwordInput   : By.id("password"),
    loginButton     : By.id("login-button"),
    shopingCart     : By.xpath("//*[@data-test='shopping-cart-link']"),
    errorMessege    : By.css("//*[@data-test='error-messege']")
    }
};

module.exports = LoginLocators;