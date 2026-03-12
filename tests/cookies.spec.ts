import { test, expect, chromium} from "@playwright/test";

test("cookies settings", async()=>{

    const browser = await chromium.launch({headless:false})  
    const context = await browser.newContext()
    const page = await context.newPage()
    
    // add cookies before launch url
    context.addCookies([    // set cookies
        {name:"myCookie1", value:"12345", url:"https://www.saucedemo.com/"},
        {name:"myCookie2", value:"67892", url:"https://www.saucedemo.com/"}
    ])
    console.log("cookies added...")

    await page.goto("https://www.saucedemo.com/")
    const allCookies = await context.cookies()
    const retriveCookie = allCookies.find((i)=>i.name==='myCookie2')
    console.log("printing cookie details: ",retriveCookie)
    expect(retriveCookie?.value).toBe('67892')
    expect(retriveCookie).toBeDefined()   // cookies should be there

    // find total no of cookies
    console.log("total no of cookies:"+allCookies.length)
    expect(allCookies.length).toBeGreaterThan(0)

    // printing all cookies
    for(const cookie of allCookies){
        console.log(`${cookie.name} : ${cookie.value}`)
    }

    // clear cookies from browser
    await context.clearCookies()

    // verify cookies after clear
    const cookies = await context.cookies()
    console.log("Total num of cookies after clear: "+cookies.length)
    expect(cookies.length).toBe(0)
})