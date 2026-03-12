/*
Visual Testing : means comaring actual and expected screenshot of UI
Whenever we are executng testcase on first time definetly fail becouse don't have expectec screenshot 
and second time onward passed beocuse first time capture and refer as Expected ui
*/

import {test, expect} from '@playwright/test'


test("visual testing1", async({page})=>{

    await page.goto("https://demowebshop.tricentis.com/")

    // full page screenshot verification
    // approach 1: using toMachSnapshot and filepath (recommended...)
    expect(await page.screenshot()).toMatchSnapshot("homepage.png")

    //or

    // approach 2: using tohaveScreenshot() and no need to pass path its default taken as testcasename
    //await expect(page).toHaveScreenshot()

    // particular element screenshot verification 

    const logo = page.locator("img[alt='Tricentis Demo Web Shop']")

    expect(await logo.screenshot()).toMatchSnapshot("logo.png")  // every page logo is there so test passed


})
