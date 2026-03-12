import {test, expect} from "@playwright/test"


test("Single file upload", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.locator("#singleFileInput").setInputFiles("uploads/file1.txt")
    await page.locator("button:has-text('Upload Single File')").click()

    const msg = await page.locator("#singleFileStatus").textContent()
    expect(msg).toContain('file1.txt')
    console.log("File uploaded successfully....")

    await page.waitForTimeout(5000)
})

test.only("Multipe files upload", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.locator("#multipleFilesInput").setInputFiles(['uploads/file1.txt','uploads/file2.txt'])
    await page.locator("button:has-text('Upload Multiple Files')").click()

    const msg = await page.locator("#multipleFilesStatus").textContent()
    expect(msg).toContain('file1.txt')
    expect(msg).toContain('file2.txt')
    console.log("Files uploaded successfully....")

    await page.waitForTimeout(5000)
})