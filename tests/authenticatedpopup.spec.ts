import {test, expect} from "@playwright/test"


test("Handling authneticated popups", async({browser})=>{

    //const context = await browser.newContext()  // approach 1
    const context = await browser.newContext({httpCredentials:{username:'admin', password:'admin'}})  // approach 2
    const page = await context.newPage()

    // Approach 1: passed credential along with url

    // await page.goto("https://admin:admin@the-internet.herokuapp.com/basic_auth")
    // await page.waitForTimeout(3000)
    // expect(await page.locator(".example p").innerText()).toContain('Congratulations!')

    // Approach 2: passed credential along with context // recommned approach 2
    await page.goto("https://the-internet.herokuapp.com/basic_auth")
    await page.waitForTimeout(3000)
    expect(await page.locator(".example p").innerText()).toContain('Congratulations!')

})