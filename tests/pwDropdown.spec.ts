import { test, expect, Locator } from "@playwright/test"
import { clearScreenDown } from "node:readline"


test("Single selection dropdown", async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    const countryDropDown:Locator = page.locator("#country")

    // four ways to select dropdown option in dropdown

    // 1. By using visible text
    //await countryDropDown.selectOption('Japan')

    // 2. By using value attribute
    //await countryDropDown.selectOption({value: "germany"})

    // 3. By using lable 
    //await countryDropDown.selectOption({label: "India"})

    // 4. By using index -- index start from zero
    await countryDropDown.selectOption({index: 4})  // france

    // verify option count in dropdown
    const dropdownOptions:Locator = countryDropDown.locator('option')
    await expect(dropdownOptions).toHaveCount(10)

    // verify option present in the dropdown or not
    //const optionsText:string[] = (await dropdownOptions.allTextContents()).map(ele=>ele.trim())
    const optionsText:string[] = (await dropdownOptions.allInnerTexts()).map(ele=>ele.trim())
    
    expect(optionsText).toContain('Canada')

    // printing option from dropdown

    for(const option of optionsText)
    {
        console.log(option)
    }
})

test("Multi selection dropdown", async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    const multiDropDown:Locator = page.locator("#colors")

    // four ways to select dropdown option in dropdown
    // 1. By using visible text select multiple option passed as an array
    //await multiDropDown.selectOption(['Red','Blue', 'Green']) 

    // 2. By using value attribute
    //await multiDropDown.selectOption(['red','blue', 'white'])  // using value

    // 3. By using lable 
    //await multiDropDown.selectOption([{label:'Red'}, {label:'White'}, {label:'Yellow'}])  // using label

    // 4. By using index -- index start from zero
    await multiDropDown.selectOption([{index:1}, {index:2}, {index:4}])  // using index

    // verify option count in dropdown
    const dropdownOptions:Locator = multiDropDown.locator('option')
    await expect(dropdownOptions).toHaveCount(7)
    await page.waitForTimeout(4000)

    // verify any option in dropdown
    const multiOptionText:String[] = (await dropdownOptions.allTextContents()).map(ele=>ele.trim())
    expect(multiOptionText).toContain('White')

    // print all option
    for(const text of multiOptionText){
        console.log(text)
    }

     
})

test("verify dropdown is sorted", async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    const sortedDropdown: Locator = page.locator("#animals option")

     const allOptionText:string[] = (await sortedDropdown.allTextContents()).map(text=>text.trim())

     const orignalList:string[] = [...allOptionText]  // ... spread operator -- created copy of orignal array to avoid updations
     const sortedList:string[] = [...allOptionText].sort()
     expect(orignalList).toEqual(sortedList)
     
})

test("verify dropdown has dublicated option", async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    const dropdownOptions:Locator = page.locator("#colors option")

    const allOptionText = (await dropdownOptions.allTextContents()).map(text=>text.trim())
    console.log(allOptionText)

    const mySet = new Set<string>()  // not allow dublicate
    const dublicate:string[] = []    // allow dublicate

    for(const text of allOptionText)
    {
        if(mySet.has(text))
        {
            dublicate.push(text)
        }
        else
        {
            mySet.add(text)
        }
    }

    console.log(mySet)
    console.log(dublicate)

})

test.only("Handle BootsStrap dropdown",async ({page})=>{

    await page.goto('https://www.flipkart.com/');

  // Close login popup if visible
  const closeButton: Locator = page.getByRole('button', { name: '✕' });

  if (await closeButton.isVisible()) {
    await closeButton.click();
  }

  // Search product
  const searchBox: Locator = page.locator("input[name='q']");
  await searchBox.fill('Motorola');
  await searchBox.press('Enter');


})