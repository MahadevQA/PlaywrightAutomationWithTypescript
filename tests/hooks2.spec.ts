import {test, expect, Page} from "@playwright/test"
// make page fixure common to all test 

let page:Page

test.beforeAll("Launch app", async({browser})=>{
    page = await browser.newPage()
    await page.goto("https://www.demoblaze.com/")
    await page.waitForTimeout(2000)
})

test.afterAll("close app", async()=>{
    await page.close()
})

test.beforeEach("login", async()=>{
    await page.locator('#login2').click()
    await page.locator('#loginusername').fill("MahadevQA")
    await page.locator('#loginpassword').fill("Mahadev123")
    await page.locator("button:has-text('Log in')").click()
})

test.afterEach("logout", async()=>{
    await page.locator("#logout2").click()
})

test("All product", async()=>{
    const produts = page.locator(".card-title")
    const count = await produts.count()
    console.log("Total no of products is: "+count)
    expect(count).toBe(9)
})

test("Add to cart", async()=>{
    await page.locator("a:has-text('Samsung galaxy s6')").click()

    page.on('dialog', async (dialog)=>{
        expect(dialog.message()).toContain("Product added.")
        await dialog.accept()
    })

    await page.locator("a:has-text('Add to cart')").click()
})

// test.describe('Login', async()=>{
//     test("All product", async()=>{
//         const produts = page.locator(".card-title")
//         const count = await produts.count()
//         console.log("Total no of products is: "+count)
//         expect(count).toBe(9)
//     })
    
//     test("Add to cart", async()=>{
//         await page.locator("a:has-text('Samsung galaxy s6')").click()
    
//         page.on('dialog', async (dialog)=>{
//             expect(dialog.message()).toContain("Product added.")
//             await dialog.accept()
//         })
    
//         await page.locator("a:has-text('Add to cart')").click()
//     })
// })

// work same if put testcase in group or without group but hooks declare outside of multiple group block
