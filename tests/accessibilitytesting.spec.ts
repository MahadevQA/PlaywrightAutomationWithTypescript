import {test, expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { stringify } from 'node:querystring'


test("accessibility testing", async({page},testInfo)=>{

    //await page.goto("https://demowebshop.tricentis.com/")  // have more num of violations
    await page.goto("https://www.w3.org/")  // no violations

    //1) scanning detect all types of WCAG(Web Content Accessibility Violation) Violations.

    const accessibilityPageScanResult = await new AxeBuilder({page}).analyze()  // create object of axebuilder and analyse page and return json object
    console.log("Total number of violations: "+accessibilityPageScanResult.violations.length)

    // Assertions
    //expect(accessibilityPageScanResult.violations).toEqual([])  // return an array

    expect(accessibilityPageScanResult.violations.length).toEqual(0)

    //2) Scanning for few WCAG Violations using withTags

     const accessibilityTagsScanResult = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze()

    //3) Scanning for few WCAG Violations using withRules

    //const accessibilityTagsScanResult = await new AxeBuilder({page}).disableRules(['duplicate-id']).analyze()

    //if share file to devloper the used below code

    await testInfo.attach("accessibility results", {
        body:JSON.stringify(accessibilityTagsScanResult, null, 2),
        contentType: 'application/json'
    })  

    // above file attached with any report attachment automatically

    console.log("Toatal no.of violation based on tags: "+accessibilityTagsScanResult.violations.length)
    expect(accessibilityTagsScanResult.violations.length).toEqual(0)
})


/**
 * downlaod @axe-core/playwright library using below command
 * npm install @axe-core/playwright
 */