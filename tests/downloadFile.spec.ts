import {test,expect} from "@playwright/test"
import fs from "fs"



test("downloading .txt file scenario", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/p/download-files_25.html")

    await page.locator('#inputText').fill("Welcome")
    await page.locator("#generateTxt").click()
 
    const [download] = await Promise.all([page.waitForEvent("download"),page.locator("#txtDownloadLink").click()])
    
    const downloadPath = "downloads/testDemoFile.txt"
    await download.saveAs(downloadPath)

    // check if file exist or not in download folder
    const fileExist = fs.existsSync(downloadPath)
    expect(fileExist).toBeTruthy()

    //cleanup downloads text file 
    if(fileExist){
        fs.unlinkSync(downloadPath)
    }

    await page.waitForTimeout(2000)
})

test.only("downloading .pdf file scenario", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/p/download-files_25.html")

    await page.locator('#inputText').fill("Welcome")
    await page.locator("#generatePdf").click()
 
    const [download] = await Promise.all([page.waitForEvent("download"),page.locator("#pdfDownloadLink").click()])
    
    const downloadPath = "downloads/testDemoPdfFile.pdf"
    await download.saveAs(downloadPath)

    // check if file exist or not in download folder
    const fileExist = fs.existsSync(downloadPath)
    expect(fileExist).toBeTruthy()

    //cleanup downloads pdf file 
    if(fileExist){
        fs.unlinkSync(downloadPath)
    }
})