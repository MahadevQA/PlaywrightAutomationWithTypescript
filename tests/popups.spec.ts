import {test, expect} from "@playwright/test"

test("Handling popups/window event", async({browser})=>{

    const context = await browser.newContext()
    const Page = await context.newPage()
    await Page.goto("https://testautomationpractice.blogspot.com/")

    await Promise.all([Page.waitForEvent('popup'), await Page.locator("#PopUp").click()])

    await Page.waitForTimeout(3000)
    const pages = context.pages()
    console.log("Total no.of pages is:"+pages.length)

    console.log("Title of main page: "+pages[0].url()) //https://testautomationpractice.blogspot.com/
    console.log("Title of child page1: "+pages[1].url()) //https://playwright.dev/
    console.log("Title of child page2: "+pages[2].url()) //https://www.selenium.dev/


    for(const pw of pages){
        const title = await pw.title()
        if(title.includes("Playwright")){
            await pw.locator(".getStarted_Sjon").click()
            await pw.close()
        }
    }
})