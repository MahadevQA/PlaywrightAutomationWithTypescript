import { test, expect, Locator } from "@playwright/test"

// iframes -- inline frame , one page embeded into another page called as iframes.

/*
Task 1. total no fremes present on webpage
*/

test("Iframes demo frame", async ({page})=>{

    await page.goto("https://ui.vision/demo/webtest/frames/")

    // get total no.of frames in webpage
    const frames = page.frames()
    console.log('Total num of frames is : '+frames.length)

    // handle frame by using frame method with using name or url
    // locate only name and url attrubute of frame
    // frame 1 
    const frame = page.frame({url: "https://ui.vision/demo/webtest/frames/frame_1.html"})
    if(frame){
        const frame1textbox:Locator = frame.locator("input[name='mytext1']")
        await frame1textbox.fill("Hello Frame1")
    }
    else{
        console.log("Frame is not availabe..")
    }

    await page.waitForTimeout(3000)

    // using frameLocator()

})

test("Iframes demo with framelocator", async ({page})=>{

    await page.goto("https://ui.vision/demo/webtest/frames/")

    // using frameLocator()  locate any attrubute of frame
    const frame3textbox = page.frameLocator("frame[src='frame_3.html']").locator("input[name='mytext3']")
    await frame3textbox.fill("Hello Frame 3")

    await page.waitForTimeout(3000)
})

test("Iframes demo with inner frame", async ({page})=>{

    await page.goto("https://ui.vision/demo/webtest/frames/")

   const frame3 = page.frame({url:"https://ui.vision/demo/webtest/frames/frame_3.html"})
   //await frame3?.locator("input[name='mytext3']").fill("Hello frame 3") // not recommended
    if(frame3){
        await frame3.locator("input[name='mytext3']").fill("Hello Frame 3")
        const childFrames = frame3.childFrames()
        console.log("Frame 3 child frame is : "+childFrames.length)

        const radioBtn = childFrames[0].getByLabel("I am a human")
        await radioBtn.check() // select radio button
        await expect(radioBtn).toBeChecked()  // assertions
    }
    else
    {
        console.log("Frame 3 not available..")
    }
    await page.waitForTimeout(3000)

})

test("handling frame 5", async ({page})=>{

    await page.goto("https://ui.vision/demo/webtest/frames/")

   const frame5 = page.frame({url:"https://ui.vision/demo/webtest/frames/frame_5.html"})

   if(frame5){
        await frame5.locator("input[name='mytext5']").fill("Welcome to frame 5")
        await frame5.locator("center a").click()
        const logo = frame5.getByAltText("Ui.Vision by a9t9 software - Image-Driven Automation")
        await expect(logo).toBeVisible()
   }
   else{
    console.log("frame 5 is not available..")
   }

    await page.waitForTimeout(3000)

    

})