exports.HomePage = class HomePage {
    constructor(page) {
        this.page = page;
        this.Products = '//div[contains(@data-testid,"view-product")]'
        this.addToCartButton = '//button[normalize-space()="Add to Cart"]'
    }

    async navigateToHomePage() {
        await this.page.goto('https://www.qapractice.com/practice-ecommerece-website');
    }

    async getProductList(ProductName) {
        const productList = await this.page.$$(this.Products);
        for (const product of productList) {
            if (await product.textContent() === ProductName) {
                await this.page.waitForTimeout(2000);
                await product.click();
                break
            }
        }
        await this.page.locator(this.addToCartButton).click()
    }
}