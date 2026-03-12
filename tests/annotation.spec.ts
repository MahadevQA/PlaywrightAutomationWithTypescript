import {test, expect} from '@playwright/test'

// Annotations: skip, only, fail, fixme, slow

//only  -- execute particular testcases
test.only("test1", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("#comboBox").click()
    const dropdownOption = page.locator("#dropdown div:nth-child(100)")
    console.log("Dropdown option is: "+await dropdownOption.innerText())
    await dropdownOption.click()
    await page.waitForTimeout(4000)
})

//skip -- 1. based on test level (intentionlay skip) 
test.skip("test2", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("#comboBox").click()
    const dropdownOption = page.locator("#dropdown div:nth-child(100)")
    console.log("Dropdown option is: "+await dropdownOption.innerText())
    await dropdownOption.click()
    await page.waitForTimeout(4000)
})

//skip -- 2. based on condition 
test("test3", async({page, browserName})=>{
    test.skip(browserName==='firefox')  // test skip if browsername is firefox
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("#comboBox").click()
    const dropdownOption = page.locator("#dropdown div:nth-child(100)")
    console.log("Dropdown option is: "+await dropdownOption.innerText())
    await dropdownOption.click()
    await page.waitForTimeout(4000)
})

//fail  --> fail testcase intentionaly
test.fail("test4", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("#comboBox").click()
    const dropdownOption = page.locator("#dropdown div:nth-child(100)")
    console.log("Dropdown option is: "+await dropdownOption.innerText())
    await dropdownOption.click()
    await page.waitForTimeout(4000)
})

//fixme -- used when known bug in code or app (same as skip)
test("test5", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("#comboBox").click()
    const dropdownOption = page.locator("#dropdown div:nth-child(100)")
    console.log("Dropdown option is: "+await dropdownOption.innerText())
    await dropdownOption.click()
    await page.waitForTimeout(4000)
})

//slow -- used when app taking time to load (triple timeout) and used inside test
test("test6", async({page})=>{
    test.slow() 
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("#comboBox").click()
    const dropdownOption = page.locator("#dropdown div:nth-child(100)")
    console.log("Dropdown option is: "+await dropdownOption.innerText())
    await dropdownOption.click()
    await page.waitForTimeout(4000)
})
