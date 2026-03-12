import {test, expect} from "@playwright/test"


test("Handling window or tab", async({browser})=>{

    const context = await browser.newContext()
    const parentPage = await context.newPage()
    await parentPage.goto("https://testautomationpractice.blogspot.com/")

    //context.waitForEvent('page')
    //await parentPage.locator("button:has-text('New Tab')").click()
    // above two statemnt fullfiled at same time and return new page for child page using promise.all() method

    const [childPage] = await Promise.all([context.waitForEvent('page'), parentPage.locator("button:has-text('New Tab')").click()])

    // childPage  --> return [Page , Void]
    // [childPage] --> return Page only not void

    // Approach 1: switch to pages and get title of page ( using context )
    const pages = context.pages()
    console.log("Total no.of pages: "+pages.length)
    console.log("Title of parent page: "+await pages[0].title())
    console.log("Title of child page: "+await pages[1].title())

    // or Approach 2: Alternate
    console.log("Title of parent page: "+await parentPage.title())
    console.log("Title of child page: "+await childPage.title())

})