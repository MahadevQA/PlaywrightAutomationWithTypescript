import { test, expect } from "@playwright/test"

// Playwright most of time automatically scrolling page vertically and horizontally as well

test("Scrolling bottom ele on pages", async({page})=>{

    await page.goto("https://gotranscript.com/text-compare")

    const blogLink = page.locator(".s-footer__bottom-links a:has-text('Blog')")

    await blogLink.click()
    await page.waitForTimeout(4000)

})

test("Scrolling and select option on dropdown", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("#comboBox").click()

    const dropdownOption = page.locator("#dropdown div:nth-child(100)")
    console.log("Dropdown option is: "+await dropdownOption.innerText())

    await dropdownOption.click()
    await page.waitForTimeout(4000)

})

test.only("Infinite Scrolling to select last book", async({page})=>{
    // here automatic scrolling not work if u want to scroll to bottom
    test.slow() // increase timeout 30sec to 90 sec mean triple of default time
    await page.goto("https://www.booksbykilo.in/new-books")

    let previousHeight = 0
    while(true){

    await page.evaluate(()=>{
        window.scrollTo(0, document.body.scrollHeight)
        })

    await page.waitForTimeout(500)
    
    const currentHight = await page.evaluate(()=>{
        return document.body.scrollHeight
    })

    // console.log("Previous height is: "+previousHeight)
    // console.log("Current height is: "+currentHight)

    if(previousHeight === currentHight){
        break  // at the bottom of page reached and break loop 
    }
    previousHeight = currentHight  
    }

    console.log("Reached at the bottom page..")
     
})

