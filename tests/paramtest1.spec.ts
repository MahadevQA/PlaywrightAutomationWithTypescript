import {test, expect} from '@playwright/test'

//multiple ways of parameterization for using short data

const items:string[] = ['laptop', 'jewelry', 'smartphone', 'Desktop']

// approach 1 : execute same testcase for multiple data using for loop
// for(const item of items){
//     test(`search text for ${item}`, async({page})=>{

//         await page.goto("https://demowebshop.tricentis.com/register")
    
//         await page.locator("#small-searchterms").fill(item)
//         console.log("item name: "+item)
//         await page.locator(".search-box .button-1[value='Search']").click()
//         //await page.waitForTimeout(10000)
//         await expect.soft(page.locator("h2 a").nth(0)).toContainText(item,{ignoreCase:true})
//     })
// }

//Approach 2: Using forEach method

// items.forEach((item)=>{
//     test(`search text for ${item}`, async({page})=>{

//         await page.goto("https://demowebshop.tricentis.com/register")
    
//         await page.locator("#small-searchterms").fill(item)
//         console.log("item name: "+item)
//         await page.locator(".search-box .button-1[value='Search']").click()
//         //await page.waitForTimeout(10000)
//         await expect.soft(page.locator("h2 a").nth(0)).toContainText(item,{ignoreCase:true})
//     })
// })


// Approach 3: Using describe block

test.describe("searching Items",async()=>{

    items.forEach((item)=>{
        test(`search text for ${item}`, async({page})=>{
    
            await page.goto("https://demowebshop.tricentis.com/register")
        
            await page.locator("#small-searchterms").fill(item)
            console.log("item name: "+item)
            await page.locator(".search-box .button-1[value='Search']").click()
            //await page.waitForTimeout(10000)
            await expect.soft(page.locator("h2 a").nth(0)).toContainText(item,{ignoreCase:true})
        })
    })

})



