import { test, expect, Locator} from "@playwright/test"

test("read all table data with pagination", async ({page})=>{

    await page.goto("https://datatables.net/examples/advanced_init/dt_events.html")

    let hasMorePages = true

    while(hasMorePages){

        const rows = await page.locator("#example tbody tr").all()
        for(let row of rows){
            console.log(await row.innerText())
        }
        await page.waitForTimeout(1000)

        const nextButton:Locator = page.locator("button[aria-label='Next']")
        const isDisabled = await nextButton.getAttribute('class')

        if(isDisabled?.includes("disabled")){  // test page disabled
            hasMorePages=false
        }
        else{
           await nextButton.click()
        }
    }
})

test("Verify record per page based on dropdown", async ({page})=>{

    await page.goto("https://datatables.net/examples/advanced_init/dt_events.html")

     const dropdown: Locator = page.locator("#dt-length-0")
     await dropdown.selectOption({label:'25'})

     await page.waitForTimeout(2000)
     const rows = await page.locator("#example tbody tr").all()
     expect(rows.length).toBe(25)

     //or 
     const rows2 = page.locator("#example tbody tr")
     await expect(rows2).toHaveCount(25)
})

test.only("Verify search record in table", async ({page})=>{

    await page.goto("https://datatables.net/examples/advanced_init/dt_events.html")

    const searchBox = page.locator("#dt-search-0")
    await searchBox.fill('Paul Byrd')
    await page.waitForTimeout(2000)
     const rows = await page.locator("#example tbody tr").all()
    
     if(rows.length>=1){

        let matchFound = false

        for(const row of rows){
            
            const text = await row.innerText()
            if(text.includes('Paul Byrd')){
                console.log("match or record found..")
                matchFound=true
                break
            }
        }

       // expect(matchFound).toBe(true)
       //or
       expect(matchFound).toBeTruthy()


     }
     else{
        console.log("No Record found...")
     }
 
})