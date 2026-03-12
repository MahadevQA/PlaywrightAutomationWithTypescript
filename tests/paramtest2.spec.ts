import {test, expect} from "@playwright/test"

const userData:string[][] = [
    ['MahadevQA', 'Mahadev123', 'valid'],
    ['MahadevQA', 'Mahadev234', 'invalid'],
    ['MahadevQA', 'Mahadev432', 'invalid']
]
for(const [username, password, validity] of userData){

    test.describe("Login data driven test", async()=>{

        test(`Login test data for ${username} and ${password}`, async({page})=>{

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
    })
}