import { test, expect } from "@playwright/test"


test("Mouse Hover Action", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    const pointmeBtn = page.locator(".dropbtn")
    await pointmeBtn.hover()
    await page.waitForTimeout(3000)
    const laptops = page.locator(".dropdown-content a:nth-child(2)")
    await laptops.hover()
    await page.waitForTimeout(1000)

})

test("Right click", async({page})=>{

    await page.goto("https://swisnl.github.io/jQuery-contextMenu/demo.html")

    const rightClickMeBtn = page.locator("span.context-menu-one")
    //right click operation

    await rightClickMeBtn.click({button: 'right'})
    await page.waitForTimeout(2000)
})

test("Double Click Action", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    const copyTextBtn = page.locator("button[ondblclick='myFunction1()']")
    await copyTextBtn.dblclick() // perform double click
    const filed2 = page.locator("#field2")
    expect(filed2).toHaveValue("Hello World!")
    await page.waitForTimeout(4000)

})

test.only("Drag and Drop Action", async({page})=>{

    await page.goto("https://practice.expandtesting.com/drag-and-drop-circles?utm_source=chatgpt.com")

    const box = page.locator("#target")
    const redBall = page.locator("div.red")
    const greenBall = page.locator("div.green")
    const blueBall = page.locator("div.blue")

    // perform drag and drop action approach 1   //recommened

    await redBall.dragTo(box)  
    await page.waitForTimeout(2000)
    await greenBall.dragTo(box)
    await page.waitForTimeout(2000)
    await blueBall.dragTo(box)
    await page.waitForTimeout(2000)

    // approach 2 ==> using mouse hover but not recommended
    
    // await redBall.hover()
    // await page.mouse.down()  // hold button // press
    // await box.hover()
    // await page.mouse.up()  //release key // unpress
    // await page.waitForTimeout(2000)

})