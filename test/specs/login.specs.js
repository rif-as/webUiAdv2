const {Builder, By} = require("selenium-webdriver");
const loginPage = require("../pages/login.page");
const screenshotPage = require("../pages/screenshot");
const chrome = require("selenium-webdriver/chrome");

describe("Open Sauce Demo", function () {
    let driver;
    let login; 
    let screenshot;

    beforeEach(async function () {
        driver = await new Builder()
            .forBrowser("chrome")
            .build();
        login = new loginPage(driver);
        screenshot = new screenshotPage(driver);
        await login.openBrowser();
    });

    afterEach(async function () {
        await driver.quit();
    });

    it("Success Login - Standard User", async function (){
        await login.inputUsername("standard_user");
        await login.inputPassword("secret_sauce");
        await login.clickLoginButton();

        await screenshot.fullScreenshot("success_login_standard_user")
    });

     it("Success Login - Glitch User", async function (){
        await login.inputUsername("performance_glitch_user");
        await login.inputPassword("secret_sauce");
        await login.clickLoginButton();

        await screenshot.elementScreenshot(By.xpath("//*[@data-test='shopping-cart-link']"),
        "login_glitch_user");
    })
});