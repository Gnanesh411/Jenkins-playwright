exports.CartPage = class CartPage {
    constructor(page) {
        this.page = page;
        this.cartLink = '//button[@id="ecom-cart-button"]'
        this.itemsInCart = '//div[contains(text(), "Laptop Pro")]'
        this.proceedButton = '//button[@id="ecom-proceed-to-buy"]'
    }

    async navigateToCart() {
        await this.page.locator(this.cartLink).click();
    }

    async checkProductInCart(productName) {
        const productList = await this.page.$$(this.itemsInCart);
        for(const product of productList) {
            const productText = await product.textContent();
            console.log(productText);
            if(productText?.includes(productName)) {
                return true;
            }
        }
        return false;
    }
}