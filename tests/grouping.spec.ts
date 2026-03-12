import {test,expect} from "@playwright/test"

test.describe("group1", async()=>{

    test("testcase 1", async({page})=>{
        console.log("Test 1")
    })
    
    test("testcase 2", async({page})=>{
        console.log("Test 2")
    })
})

test.describe("group2", async()=>{

    test("testcase 3", async({page})=>{
        console.log("Test 3")
    })
    
    test("testcase 4", async({page})=>{
        console.log("Test 4")
    })
})