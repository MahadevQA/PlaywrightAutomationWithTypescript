import {Page, Locator} from "@playwright/test"


export class HomePage
{
    private readonly page:Page
    private readonly allProductList:string
    private readonly addToCartButton:Locator
    private readonly cartLink: Locator

    constructor(page:Page){

        this.page = page
        this.allProductList = ".hrefch"
        this.addToCartButton = this.page.getByRole('link', { name: 'Add to cart' })
        this.cartLink = this.page.locator("#cartur")
    }

    async addProductToCart(productName:string):Promise<void>
    {
        await this.page.waitForSelector(this.allProductList)
        const productElements = await this.page.locator(this.allProductList).all()

        for(const product of productElements){
            const name = await product.textContent()
            console.log(name)

            if(name?.trim()===productName){
                await product.click()
                break
            }
        }

        // Handle alert / dialog after clicking "Add to Cart"
        this.page.on('dialog', async (dialog)=>{
    
            if(dialog.message().includes('added')){
                await dialog.accept()
            }
        })
        await this.addToCartButton.click()
    }

    async gotoCart()
    {
        await this.cartLink.click()
    }

}