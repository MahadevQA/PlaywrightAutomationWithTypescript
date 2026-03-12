/*
Keyboard Methods:
1. insertText
2. down
3. up
4. type
5. press

*/

import {test, expect} from "@playwright/test"

test("Keyboard Actions", async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    //1. focus on input1 box
    const input1 = page.locator("#input1")
    await input1.focus()

    //2. Enter text on input1 box
    await page.keyboard.insertText("Welcome")

    //3. select all text in input1 box
    // await page.keyboard.down("Meta")  // Control used for windows and mac used Meta
    // await page.keyboard.press("A")
    // await page.keyboard.up("Meta")
    await page.keyboard.press("Meta+A")

    //4. copy all text in input1 box
    // await page.keyboard.down("Meta")
    // await page.keyboard.press("C")
    // await page.keyboard.up("Meta")
    await page.keyboard.press("Meta+C")

    //5. Enter tab 2 times
    await page.keyboard.press("Tab")
    await page.keyboard.press("Tab")

    //6.Paste text to input2 box
    // await page.keyboard.down("Meta")
    // await page.keyboard.press("V")
    // await page.keyboard.up("Meta")
    await page.keyboard.press("Meta+V")

    //7. Enter tab 2 times
    await page.keyboard.press("Tab")
    await page.keyboard.press("Tab")

    //8.Paste text to input3 box
    await page.keyboard.press("Meta+V")

    await page.waitForTimeout(5000)
})