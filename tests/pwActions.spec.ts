import { test, expect, Locator } from "@playwright/test"


test("Handling textbox", async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

   const fullName:Locator =  page.locator("#name")
   await expect(fullName).toBeVisible()
   await expect(fullName).toBeEnabled()

   //enter value in textbox
   await fullName.fill("John Carter")

   //get value inside textbox
   console.log("Input value of textbox: "+await fullName.inputValue())
})

test.only("Handling checkboxes", async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    // Select specific element 
    const sundayCheckbox: Locator = page.getByLabel('Sunday')
    await sundayCheckbox.check()
    await expect(sundayCheckbox).toBeChecked()  // element should be checked

    await page.waitForTimeout(2000)

    await sundayCheckbox.uncheck()

    // Apply validation on all checkboxes
    const days:string[] = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
    const checkboxes:Locator[] = days.map(ele => page.getByLabel(ele))
    expect(checkboxes.length).toBe(7)

    // Select all checkboxes
    for(const checkbox of checkboxes){
        await checkbox.check()
        await expect(checkbox).toBeChecked()
    }

    await page.waitForTimeout(2000)

    // uncheck last 3 element of days 

    for(const cb of checkboxes.slice(-3))  //slice(-3) it will return only last 3 element of array
    {
        await cb.uncheck()
        await expect(cb).not.toBeChecked()  // verify checkbox is deselected
    }
    await page.waitForTimeout(2000)

    // toggle checkbox: if checked - then uncheked, if unchecked then checkd and do validation as well

    for(const cb of checkboxes)
    {
        if(await cb.isChecked()){ // if checked then unchecked it
            await cb.uncheck()
            await expect(cb).not.toBeChecked()
        }
        else{                    // if unchecked then checked it
            await cb.check()
            await expect(cb).toBeChecked()
        }
    }
    await page.waitForTimeout(2000)

    // unchecked all checkbox

    for(const cb of checkboxes)
        {
            if(await cb.isChecked()){ // if checked then unchecked it
                await cb.uncheck()
                await expect(cb).not.toBeChecked()
            }
        }
        await page.waitForTimeout(2000)

    // Select random checkboxes

    const randomNo:number[] = [1,3,5]

    for(const i of randomNo){
        await checkboxes[i].check()
        await expect(checkboxes[i]).toBeChecked()
    }

    await page.waitForTimeout(2000)

  })