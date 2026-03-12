import {test,expect} from "@playwright/test"


test("autowating and forcing", async({page})=>{

    await page.goto("https://demowebshop.tricentis.com/register")

    // Notes: Autowating works for action (default timeout is: 30sec) and assertion (default timeout is: 5sec)
    // normal action : mandatory to passed actionable checks
    // force action : not mandatory to passed actionable checks but it won't availabe for assertion

    // assertion checks  -- auto wait works
    expect(page).toHaveTitle("Demo Web Shop. Register")
    expect(page).toHaveURL('https://demowebshop.tricentis.com/register')

    // action checks  -- auto wait works
    await page.locator("#small-searchterms").fill('laptop', {force:true})   // force action - without passing action checks before clicking or entering
    await page.locator("input[class='button-1 search-box-button']").click({force:true})
    await page.waitForTimeout(3000)
})

test.only("Global and local timeout", async({page})=>{

    test.setTimeout(60000)  // 60sec applicable for only this testcases
    // local timeout override by global timeout (default local timeout executed)

    await page.goto("https://demowebshop.tricentis.com/register")
    expect(page).toHaveTitle("Demo Web Shop. Register",{timeout:30000})  // local expect timeout 
    expect(page).toHaveURL('https://demowebshop.tricentis.com/register', {timeout:30000}) // local expect timeout 

    await page.locator("#small-searchterms").fill('laptop')   
    await page.locator("input[class='button-1 search-box-button']").click()
    
})