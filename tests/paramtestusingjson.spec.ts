import {test, expect} from "@playwright/test"
import fs from 'fs'


//Reading data from json file
const jsonPath = 'testdata/loginData.json'
const userData:any = JSON.parse(fs.readFileSync(jsonPath,'utf-8'))

test.describe("Login data driven test", async()=>{
    for(const [username, password, validity] of userData){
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
                await page.waitForTimeout(2000)
                await page.locator("(//button[text()='Close'])[3]").click()
            }
        })
    }
})    