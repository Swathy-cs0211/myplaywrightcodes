import { Given, Then, When } from "@cucumber/cucumber";
import { chromium, firefox, webkit } from "playwright/test";

let page: {
    [x: string]: any;
    locator: any; goto: (arg0: string) => any; getByLabel: (arg0: string) => string[]; getByRole: (arg0: string, arg1: { name: string; }) => {
        [x: string]: any; (): any; new(): any; click: { (): any; new(): any; };
    }; getByText: (arg0: string) => any;
}, browser: {
    contexts(): unknown; newContext: (arg0: { viewport: null; }) => any; close: () => any;
};

Given('i launch the browser', async function () {

    console.log("i launch the browser")

    browser = await chromium.launch({
        headless : false,
        args : ["--start-maximized"]
    })

    const context = await browser.newContext({viewport : null})

    page = await context.newPage()
});


Then('i launch the url', async function () {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    // await page.locator("xpath/css").fill()

    // await page.locator("").inserttext()

    // await page.locator("").click()

    // await page.locator("").clear()
});

Then('i close the browser', async function () {

    await browser.close()
});

Then('i launch the test automation practice url',async function () {
  
    await page.goto("https://testautomationpractice.blogspot.com/")
});

When('i launch the test automation practice url',async function () {
  
    await page.goto("https://testautomationpractice.blogspot.com/")
});

