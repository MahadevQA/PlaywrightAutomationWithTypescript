// dialog are auto dismissed by playwright . so you don't have to handle them.

import { test, expect, Locator } from '@playwright/test'

// alert(), confirm(), prompt()

test('Handling Alert Dialog', async ({page}) =>
{
    await page.goto("https://testautomationpractice.blogspot.com/")

    // if u want to do some validation or action on alert first we need to enable dialog handler or register

    page.on("dialog", dialog=>{
        console.log("Alert text message is: "+dialog.message()) // get text messege of alert
        console.log("Dialog type is: "+dialog.type())  // type of dialog
        expect(dialog.message()).toContain("I am an alert box!")
        expect(dialog.type()).toContain('alert')
        dialog.accept()
        // dialog.dismiss()
    })
    await page.locator("#alertBtn").click()
})

test('Handling confirmation Dialog', async ({page}) =>
    {
        await page.goto("https://testautomationpractice.blogspot.com/")

        page.on('dialog', dialog=>{
            console.log("type of dialog is: "+dialog.type())
            console.log("Confirmation message is : "+dialog.message())
            expect(dialog.type()).toContain("confirm")
            expect(dialog.message()).toContain("Press a button!")
            dialog.accept() // click on ok button
            //dialog.dismiss() // clikc on cancel button
        })

        await page.locator("#confirmBtn").click()
        await page.waitForTimeout(2000)
        expect(await page.locator("#demo").innerText()).toContain("You pressed OK!")
        //expect(await page.locator("#demo").innerText()).toContain("You pressed Cancel!")
    
    })

    test("Handle prompt dialog", async({page})=>{
        await page.goto("https://testautomationpractice.blogspot.com/")

        page.on("dialog", dialog=>{

            console.log("Dialog message is: "+dialog.message())
            console.log("type of dialog is: "+dialog.type())
            console.log("Default of dialog: "+dialog.defaultValue())
            expect(dialog.message()).toContain("Please enter your name:")
            expect(dialog.type()).toContain("prompt")
            expect(dialog.defaultValue()).toContain("Harry Potter")
            dialog.accept('John')  //click on ok // update value we need to pass this name inside od accetpt method
            //dialog.dismiss()  // click on cancel
        })

        await page.locator("#promptBtn").click()
        await page.waitForTimeout(2000)
        expect(await page.locator("#demo").innerText()).toContain("Hello John! How are you today?")
    })