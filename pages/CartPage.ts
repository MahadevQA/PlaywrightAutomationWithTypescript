import {Page,Locator} from "@playwright/test"



export class CartPage
{

    private readonly page:Page
    private readonly allProductNamesInCart: string

    constructor(page:Page){
        this.page = page
        this.allProductNamesInCart = "#tbodyid tr td:nth-child(2)"
    }

    async checkProductInCart(productName:string):Promise<boolean>
    {
        const products = await this.page.locator(this.allProductNamesInCart).all()

        for(const product of products){
            const name = (await product.textContent())?.trim()
            if(name===productName){
                return true
            }
        }
        return false
    }

}