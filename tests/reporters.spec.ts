import {test, expect} from '@playwright/test'

test('Login test for user1', async({page})=>{

    await page.goto("https://www.demoblaze.com/index.html")
    await page.locator("#login2").click()
    await page.locator("#loginusername").fill("MahadevQA")
    await page.locator("#loginpassword").fill("Mahadev123")
    await page.locator("button:has-text('Log in')").click()
    await expect(page.locator("a:has-text('Welcome MahadevQA')")).toBeVisible()
})

test('Login test for user2', async({page})=>{

    await page.goto("https://www.demoblaze.com/index.html")
    await page.locator("#login2").click()
    await page.locator("#loginusername").fill("MahadevQA")
    await page.locator("#loginpassword").fill("Mahadev123")
    await page.locator("button:has-text('Log in')").click()
    await expect(page.locator("a:has-text('Welcome MahadevQA')")).toBeVisible()
})

test('Login test for user3', async({page})=>{

    await page.goto("https://www.demoblaze.com/index.html")
    await page.locator("#login2").click()
    await page.locator("#loginusername").fill("MahadevQA")
    await page.locator("#loginpassword").fill("Mahadev123")
    await page.locator("button:has-text('Log in')").click()
    await expect(page.locator("a:has-text('Welcome MahadevQA')")).toBeVisible()
})


/*

After executing testcase allure-result file is genarated , to view allure report follow below steps:
1. install allure cli ==> npm install -g allure-commadline
2. allure --version
3. genarate allure report==> allure generate ./allure-results -o ./allure-report
4. open generated report ==> allure open ./allure-report  ==> report open in browser

NOTE: step 3 and 4 are repeated after testcases executions
*/