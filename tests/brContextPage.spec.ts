// with the help of browser we need to create n no.of context and with the help of 
// context we need to create n no.of pages
// Advantages: Working on multiple application at a time

import {test, expect, chromium} from "@playwright/test"


test("browser context demo", async()=>{

    const browser = await chromium.launch() // create browser
    const context = await browser.newContext()  // create context

    // Creating 2 pages
    const page1 = await context.newPage()   // create page1
    const page2 = await context.newPage()   // create page2

    // get total no of pages from context
    const pages = context.pages()
    console.log("Total no of pages from context is: "+pages.length)  // 2

    // used pages to work on diff application 

    await page1.goto("https://playwright.dev/")
    await expect(page1).toHaveTitle("Fast and reliable end-to-end testing for modern web apps | Playwright")

    await page2.goto("https://www.selenium.dev/")
    await expect(page2).toHaveTitle("Selenium")
    await page1.waitForTimeout(5000)
    await page2.waitForTimeout(2000)
})