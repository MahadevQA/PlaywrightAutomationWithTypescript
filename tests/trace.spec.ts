import { test, expect, Locator } from "@playwright/test"


test("Handling tracing", async ({page, context})=>{

    context.tracing.start({screenshots:true, snapshots:true})

    await page.goto('https://testautomationpractice.blogspot.com/')

   const fullName:Locator =  page.locator("#name")
   await expect(fullName).toBeVisible()
   await expect(fullName).toBeEnabled()

   //enter value in textbox
   await fullName.fill("John Carter")

   //get value inside textbox
   console.log("Input value of textbox: "+await fullName.inputValue())
   context.tracing.stop({path: 'traces/trace.zip'})

   //open trace.zip file ==> npx playwright show-trace traces/trace.zip
})