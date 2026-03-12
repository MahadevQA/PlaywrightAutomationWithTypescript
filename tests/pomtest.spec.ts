import {test, expect} from "@playwright/test"
// importing pages modules indivisual
import {LoginPage} from "../pages/LoginPage"
import {HomePage} from "../pages/HomePage"
import {CartPage} from "../pages/CartPage"

//importing all modules in one go
//import {LoginPage, HomePage, CartPage} from "../pages"


test('User can login, add product to the cart', async ({page})=>
{

    await page.goto("https://www.demoblaze.com/index.html")

    //Login Page -- login to app
    const loginPage = new LoginPage(page)
    loginPage.performLogin("MahadevQA","Mahadev123")

    
    //Home Page -- add product to cart
    const homePage = new HomePage(page)
    homePage.addProductToCart("Samsung galaxy s7")
    await page.waitForTimeout(5000)
    homePage.gotoCart()
    await page.waitForTimeout(4000)

    // Cart Page -- verify added product add in cart or not 
    const cartPage = new CartPage(page)
    const isProductInCart = await cartPage.checkProductInCart("Samsung galaxy s7")
    expect(isProductInCart).toBe(true)
})


