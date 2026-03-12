import {test, expect} from '@playwright/test'


test("Screenshot demo", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    const currentDateTimestamp = Date.now()

    // take screenshot for only view page
    await page.screenshot({path:'screenshots/homepage'+currentDateTimestamp+'.png'})

    // take screenshot for all(full) page 
    await page.screenshot({path:'screenshots/fullpage'+currentDateTimestamp+'.png', fullPage:true})

    // take screenshot for specific section or locators
    await page.locator("div[itemprop='blogPost']").screenshot({path:'screenshots/specificSection'+currentDateTimestamp+'.png'})

})

// majour setup the global setting with take screenshot whrn test fail only-on-failure