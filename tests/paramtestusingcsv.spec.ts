// note: for csv we need to used external library csv-parse using command=> npm install csv-parse

import {test, expect} from "@playwright/test"
import fs from 'fs'
import {parse} from "csv-parse/sync"  // sync file meand read file



//Reading data from .csv file
const csvfilePath = 'testdata/data.csv'
const fileContent = fs.readFileSync(csvfilePath, 'utf-8')
const userData:any = parse(fileContent, {columns:true, skip_empty_lines:true})  // follow based on column data and skip any record(row) is empty

test.describe("Login data driven test", async()=>{
    for(const loginData of userData){
        test(`Login test for ${loginData.username} and ${loginData.password}`, async({page})=>{

            await page.goto("https://www.demoblaze.com/index.html")
            await page.locator("#login2").click()
            await page.locator("#loginusername").fill(loginData.username)
            await page.locator("#loginpassword").fill(loginData.password)
            
            if(loginData.validity.toLowerCase()==='valid'){
        
                await page.locator("button:has-text('Log in')").click()
                await expect(page.locator(`a:has-text('Welcome ${loginData.username}')`)).toBeVisible()
            }
            else{
        
                page.on('dialog', async dialog=>{
                    expect(dialog.message()).toContain('Wrong password.')
                    await dialog.accept()
                })
        
                await page.locator("button:has-text('Log in')").click()
                await page.waitForTimeout(2000)
                await page.locator("(//button[text()='Close'])[3]").click()
            }
        })
    }
})    


// note: for csv we need to used external library csv-parse using command=> npm install csv-parse