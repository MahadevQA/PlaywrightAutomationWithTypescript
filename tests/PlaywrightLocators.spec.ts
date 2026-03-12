import { test, expect, Locator} from '@playwright/test'


test('Playwright buildin Locators', async ({page})=>{

    await page.goto('https://demo.nopcommerce.com/')

    // getByAltText  -- means all image alt text
    const logo:Locator = page.getByAltText('nopCommerce demo store')

    await expect(logo).toBeVisible()

    // getByText -- where we need to passed full text, partial text or regular expression
   const BookLink:Locator =  page.getByText("Welcome to our store")  // /Welcome\sto\sour\sstore/i
   console.log(await BookLink.textContent())

   // getByPlaceholder
   const searchStoreTextbox:Locator = page.getByPlaceholder('Search store')
   await searchStoreTextbox.fill("Test Data")

   //getByLable
   const ExcCheckbox:Locator = page.getByLabel('Excellent')
   await ExcCheckbox.check()

   // getByRole
   const searchButton: Locator = page.getByRole('button',{name : 'Search'})
   await searchButton.click()

   await page.goBack()

   //getByTitle
   const electronicTitle:Locator = page.getByTitle('Show products in category Electronics').first()
   console.log(await electronicTitle.textContent())

   //getByTestId
   const username:Locator = page.getByTestId('username'); 
})