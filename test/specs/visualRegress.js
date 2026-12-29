const {Builder, By, until} = require("selenium-webdriver");
const loginPage = require("../pages/login.page");
const screenshotPage = require("../pages/screenshot");
const visualRegression = require("../../utilities/visual_regression.helper")
const assert = require("assert");

describe("Open Sauce Demo", function () {
    let driver;
    let login; 
    let screenshot;
    let visualHelper = new visualRegression();

    beforeEach(async function () {
        driver = await new Builder()
            .forBrowser("chrome")
            .build();
        login = new loginPage(driver);
        screenshot = new screenshotPage(driver);
        visualHelper = new visualRegression(driver);
        await login.openBrowser();
    });

    afterEach(async function () {
        await driver.quit();
    });

    it("Positive Case : Success Login - Standard User", async function (){
        await login.inputUsername("standard_user");
        await login.inputPassword("secret_sauce");
        await login.clickLoginButton();

        await screenshot.fullScreenshot("visual_standard_user");

        visualHelper.saveCurrentScreenshot(
            "screenshots/visual_standard_user.png",
            "visual_standard_user.png"
        );

        const result = visualHelper.compareImages(
            "visual_standard_user.png"
        );

        if(!(await result).hasBaseline){
            visualHelper.saveAsBaseline(
                "visual_standard_user.png"
            );

            console.log("Baseline created : visual_standard_user.png");
        }else{
            assert.strictEqual(
                (await result).match,
                true
            );
            
        }
    });

     it("Negative Case : Wrong Password", async function (){
        await login.inputUsername("standard_user");
        await login.inputPassword("admin123");
        await login.clickLoginButton();

        await screenshot.elementScreenshot(By.xpath("//*[@data-test='error']"),
        "visual_wrong_password");

        visualHelper.saveCurrentScreenshot(
            "screenshots/visual_wrong_password.png",
            "visual_wrong_password.png"
        );

        const result = visualHelper.compareImages(
            "visual_wrong_password.png"
        );

        if(!(await result).hasBaseline){
            visualHelper.saveAsBaseline(
                "visual_wrong_password.png"
            );

            console.log("Baseline created : visual_wrong_password.png");
        }else{
            assert.strictEqual(
                (await result).match,
                true
            );
        }

        let errorMessage = await driver.wait(
            until.elementLocated(
            By.xpath("//*[@data-test='error']")
            ),
            10000
        )
        
        assert.strictEqual(
            await errorMessage.isDisplayed(),
            true
        );
    })
});