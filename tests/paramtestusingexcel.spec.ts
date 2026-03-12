// read data in excel(.xlsx) and put in js and then used testcase level
// note: for excel we need to used external library xlsx using command=> npm install xlsx

import {test, expect} from "@playwright/test"
import * as xlsx from 'xlsx'


// Reading data from .xlsx file
const xlsxfilePath = 'testdata/logindata.xlsx'
const workbook = xlsx.readFile(xlsxfilePath)   // open excel file
const sheetname = workbook.SheetNames[0]  // get first sheetname for all sheet, like 'Sheet1'
const worksheet = workbook.Sheets[sheetname]  // get data from sheet1

//convert xlsx to json
const userData:any = xlsx.utils.sheet_to_json(worksheet)  // return array of object not array used {} instead of [] in for loop

 
test.describe("Login data driven test", async()=>{
    for(const {username, password, validity} of userData){
        test(`Login test for ${username} and ${password}`, async({page})=>{

            await page.goto("https://www.demoblaze.com/index.html")
            await page.locator("#login2").click()
            await page.locator("#loginusername").fill(username)
            await page.locator("#loginpassword").fill(password)
            
            if(validity.toLowerCase()==='valid'){
        
                await page.locator("button:has-text('Log in')").click()
                await expect(page.locator(`a:has-text('Welcome ${username}')`)).toBeVisible()
            }
            else{
        
                page.on('dialog', async dialog=>{
                    expect(dialog.message()).toContain('Wrong password.')
                    await dialog.accept()
                })
        
                await page.locator("button:has-text('Log in')").click()
                await page.locator("(//button[text()='Close'])[3]").click()
            }
        })
    }
})    