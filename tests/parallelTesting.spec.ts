import {test} from '@playwright/test'

// make fullyparallel: true in config.ts file and declare excution config. in test the test override for global
//test.describe.configure({mode:'serial'}) // searial execution
test.describe.configure({mode:'parallel'})  // parallel execution 

test.describe("Group1", async()=>{

    test("Test1", async()=>{
        console.log("Test1")
    })

    test("Test2", async()=>{
        console.log("Test2")
    })

    test("Test3", async()=>{
        console.log("Test3")
    })

    test("Test4", async()=>{
        console.log("Test4")
    })

    test("Test5", async()=>{
        console.log("Test5")
    })
})


//notes: if fullyParallel: true and worker is 1 then test executed in serial mode
// if fullyParallel: true and worker is >1 then test executed in parallel mode
// if worker not decleare then based testcases count total worker is allocated eg. ts 5 then worker is 5
