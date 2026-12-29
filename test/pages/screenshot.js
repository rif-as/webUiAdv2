const fs = require("fs");

class ScreenshotPage {
    constructor(driver) {
        this.driver = driver;


        if (!fs.existsSync("screenshots")) {
            fs.mkdirSync("screenshots");
        }
    }

    async fullScreenshot(filename) {
        const fullScreenshot = await this.driver.takeScreenshot();

        fs.writeFileSync(`screenshots/${filename}.png`,
            fullScreenshot,
            "base64"
        );
    }

    async elementScreenshot(element, filename) {
        const elementScreenshot = await this.driver
        .findElement(element)
        .takeScreenshot();

        fs.writeFileSync(`screenshots/${filename}.png`,
            elementScreenshot,
            "base64"
        );
    }
}

module.exports = ScreenshotPage;