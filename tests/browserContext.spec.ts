import { test, expect, chromium} from "@playwright/test";

test("browser settings", async()=>{

    const browser = await chromium.launch({headless:false})  // headless:false => UI Display
    //const browser = await chromium.launch({headless:true})   // headless:true => UI not display
    
    const context = await browser.newContext(
        {
            viewport: {height:1600, width:1750}, // page size 
            locale:'en-US',  // lanuage
            //proxy: {server:'https://myproxy.com:4356'},  // url along wwith port
            ignoreHTTPSErrors: true   // handle SSL certificate
        }
    )

    const page = await context.newPage()

    await page.goto("https://expired.badssl.com/")

    await page.waitForTimeout(5000)


})