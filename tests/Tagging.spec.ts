import {test, expect, Locator} from "@playwright/test"

//test("@smoke @sanity Single file upload",{}, async({page})=>{  // older way to declare tag

test("Single file upload",{tag:'@sanity'}, async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.locator("#singleFileInput").setInputFiles("uploads/file1.txt")
    await page.locator("button:has-text('Upload Single File')").click()

    const msg = await page.locator("#singleFileStatus").textContent()
    expect(msg).toContain('file1.txt')
    console.log("File uploaded successfully....")

    await page.waitForTimeout(5000)
})

test("Multipe files upload",{tag:'@regression'}, async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.locator("#multipleFilesInput").setInputFiles(['uploads/file1.txt','uploads/file2.txt'])
    await page.locator("button:has-text('Upload Multiple Files')").click()

    const msg = await page.locator("#multipleFilesStatus").textContent()
    expect(msg).toContain('file1.txt')
    expect(msg).toContain('file2.txt')
    console.log("Files uploaded successfully....")

    await page.waitForTimeout(5000)
})
 
test("Single selection dropdown",{tag: ['@regression','@sanity']}, async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    const countryDropDown:Locator = page.locator("#country")
    await countryDropDown.selectOption({index: 4})  // france

    // verify option count in dropdown
    const dropdownOptions:Locator = countryDropDown.locator('option')
    await expect(dropdownOptions).toHaveCount(10)

    const optionsText:string[] = (await dropdownOptions.allInnerTexts()).map(ele=>ele.trim())
    
    expect(optionsText).toContain('Canada')

    // printing option from dropdown

    for(const option of optionsText)
    {
        console.log(option)
    }
})

test("Multi selection dropdown",{tag:'@smoke'}, async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    const multiDropDown:Locator = page.locator("#colors")

    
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

test("verify dropdown is sorted",{tag:['@smoke','@regression']}, async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    const sortedDropdown: Locator = page.locator("#animals option")

     const allOptionText:string[] = (await sortedDropdown.allTextContents()).map(text=>text.trim())

     const orignalList:string[] = [...allOptionText]  // ... spread operator -- created copy of orignal array to avoid updations
     const sortedList:string[] = [...allOptionText].sort()
     expect(orignalList).toEqual(sortedList)
     
})

test("verify dropdown has dublicated option",{tag:['@sanity','@smoke']}, async ({page})=>{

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
 
/*

Scenario:
1.run all testcases which has @sanity tag 
npx playwright test tests/Tagging.spec.ts --headed --grep '@sanity'  // 4

2.run all testcases which has @regression tag 
npx playwright test tests/Tagging.spec.ts --headed --grep '@regression'  // 3

3.run all testcases which has @smoke tag 
npx playwright test tests/Tagging.spec.ts --headed --grep '@smoke'   //3

4.run all testcases which belong to sanity and regression both tag only
npx playwright test tests/Tagging.spec.ts --headed --grep '(?=.*@sanity)(?=.*@regression)'  //1

5. run testcase belong to either sanity or regression
npx playwright test tests/Tagging.spec.ts --headed --grep "@sanity|@regression"  //5

6. run testcases which has sanity but not belong to regression
npx playwright test tests/Tagging.spec.ts --headed --grep @sanity --grep-invert @regression   //2

7. run all testcases except sanity 
npx playwright test tests/Tagging.spec.ts --headed --grep-invert @sanity   //3

*/