import {test, expect} from '@playwright/test'

test.beforeAll('Before all',async()=>{
    console.log("Before all testcases")  //executing once before all testcases
    // database connection or open excel
})

test.afterAll('After all',async()=>{
    console.log("After all testcases")  //executing once after all testcases
    // database disconnection or close excel
})

test.beforeEach("Before each", async()=>{
    console.log("Before each test")  // executing before each testcase
    //keep logon code
})

test.afterEach("After each", async()=>{
    console.log("After each test")  // executing after each testcase
    //keep logout code
})


test("testcase 1", async({page})=>{
    console.log("Test 1")
})

test("testcase 2", async({page})=>{
    console.log("Test 2")
})

test("testcase 3", async({page})=>{
    console.log("Test 3")
})

test("testcase 4", async({page})=>{
    console.log("Test 4")
})