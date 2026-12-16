exports.CartPage = class CartPage {
    constructor(page) {
        this.page = page
        this.noOfProdcuts = '//tbody[@id="tbodyid"]/tr/td[2]'
    }

    async checkProductInCart(productName) {
        const productList = await this.page.$$(this.noOfProdcuts)
        for(const product of productList) {
            console.log(await product.textContent())
            if(productName === await product.textContent()) {
                return true
                break
            }
        }
    }
}