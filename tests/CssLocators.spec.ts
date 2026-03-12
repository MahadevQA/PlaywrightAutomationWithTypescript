// CSS -- Cascading Style Sheets    -- HTML + JS + CSS

/*
Types of CSS Locators:
1. Absolute Css Locator
2. Relative Css Locator

*/

import {test, expect, Locator} from '@playwright/test'

test('CSS Locator', async ({page})=>{

    await page.goto('https://demowebshop.tricentis.com/register')

    // css with tagname and id
    //const searchTextBox:Locator = page.locator('#small-searchterms')
    const searchTextBox:Locator = page.locator('input#small-searchterms')
    await expect(searchTextBox).toBeVisible()
    await searchTextBox.fill('Test Automation')

    // css with tagname and class

    //const textbox:Locator = page.locator('.search-box-text') // only class
    const textbox:Locator = page.locator('input.search-box-text')  // used tag and class
    await expect(textbox).toBeVisible()

    // css with tag and any attribute  not mandatory to used single or double quoate in value

    const maleCheckbox:Locator = page.locator('label[for=gender-male]')
    expect(maleCheckbox).toBeVisible()


    // Css with tagname, id and class

    const txtBox:Locator = page.locator('input.search-box-text#small-searchterms')
    await expect(textbox).toBeVisible()

    
    await page.waitForTimeout(5000);
})