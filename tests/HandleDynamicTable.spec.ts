import { test, expect, Locator } from "@playwright/test"

test("Dynamic Table", async ({page})=>{

    await page.goto('https://practice.expandtesting.com/dynamic-table')

    const table:Locator = page.locator("table.table tbody")
    await expect(table).toBeVisible()

    // find no. of rows
    const rows:Locator[] = await table.locator('tr').all()
    console.log("total no.of rows: "+rows.length)
    expect(rows).toHaveLength(4)

    //For Chrome process get value of CPU load.
let cpuLoad=''
let diskSize = ''
let network = ''
let memory = ''
    for(const row of rows){

        const processName:string = await row.locator('td').nth(0).innerText()
        const allMBText:string[] = await row.locator('td',{hasText:/\d+\s*MB$/}).allInnerTexts()
        console.log("array of mb:"+allMBText)
        if(processName === 'Chrome'){
            //cpuLoad = await row.locator("td:has-text('%')").innerText()
            //or
             cpuLoad = await row.locator("td", {hasText:'%'}).innerText()
             console.log("CPU load is : "+cpuLoad)
             diskSize = await row.locator('td',{hasText:'MB/s'}).innerText()
             console.log("disk size for chrome is: "+diskSize)
        
        }

        if(processName === 'Firefox'){

            network = await row.locator('td', {hasText:'Mbps'}).innerText()
            console.log("Network speed for firefox: "+network)
            memory = await row.locator('td',{hasText:/\d+\s*MB$/}).innerText()
            console.log("memory used for firefox: "+memory)
        }
    }

    const yellowBoxText:string = await page.locator('#chrome-cpu').innerText()

    console.log("Yellow box text for chrome is: "+yellowBoxText)

    if(yellowBoxText.includes(cpuLoad)){
        console.log("CPU load of chrome is equal")
    }
    else{
        console.log("CPU load of chrome is not equal")
    }

    expect(yellowBoxText).toContain(cpuLoad)
})