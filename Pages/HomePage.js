exports.HomePage = class HomePage {
    constructor(page) {
        this.page = page
        this.productList = '//*[@id="tbodyid"]/div/div/div/h4/a'
        this.addToCartButton = '//a[normalize-space()="Add to cart"]'
        this.cartLink = '//a[normalize-space()="Cart"]'
    }

    async addProductToCart(productName) {
        const productList = await this.page.$$(this.productList)
        for(const product of productList) {
            if(productName === await product.textContent()) {
                await product.click()
                break
            }
        }
        await this.page.on('dialog', async dialog => {
            if(dialog.message() === 'Product added.') {
                await dialog.accept()
            }
        })
        await this.page.locator(this.addToCartButton).click()
    }

    async gotoCartPage() {
        await this.page.locator(this.cartLink).click()
    }
}