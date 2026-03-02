//  User Successfully Landed on Home Page and Validate the Page
// User Successfully Searched for a Valid Product and Validate Search Results
// User Successfully Navigated to Product Details Page and Validate Product Information
// User Successfully Added Product to Cart and Validate Cart Update
// User Successfully Navigated to Cart Page and Validate Added Product


const { test, expect } = require('@playwright/test');


class Flipkartapp {
    constructor(page) {
        this.page = page;
        //this.logo = page.locator('//div[@class="CTTtEa"]//div[@class="grid-formation grid-column-6"]')[1]
        this.logo = page.locator('(//div[@class="CTTtEa"]//div[@class="_1psv1zeb9 _1psv1ze0 _1psv1zei9 _1psv1zeia _1psv1zein _1psv1zedi _1psv1zefu _1psv1zek9"])[1]');
        this.login = page.locator('//a[contains(text(),"Login")]')
        //this.searchBox = page.locator('//input[@placeholder="Search for Products, Brands and More"]:not([readonly])');
        this.searchBox = page.locator('//input[@placeholder="Search for Products, Brands and More" and not(@readonly)]');

        this.products = page.locator('//div[@data-id]');
        //this.noResultsMsg = page.locator('//*[contains(text(),"No results found")]');
        this.productName = page.locator('//div[contains(text(),"APPLE")]');
        this.productImage = page.locator('(//img[@alt="Image"])[1]')

        this.productPrice = page.locator('//div[@class="v1zwn21j v1zwn20 _1psv1zeb9 _1psv1ze0"]');
        this.productDescription = page.locator('//div[contains(text(),"Description")]');
       // this.scrollDown = page.locator('//div[@class="lQLKCP"]');
        this.addToCartIcon = page.locator('//div[@class="css-175oi2r" and @style="align-items: center; justify-content: center; z-index: 2; border-color: rgb(214, 214, 214); height: 44px; width: 44px; border-radius: 12px; border-width: 1px;"]');
        this.cartIcon = page.locator('//span[text()="Cart"]');
        //this.cartCount = page.locator('//span[contains(@class,"cart")]');
        this.placeOrderBtn = page.locator('//button[@class="dSM5Ub JMrpad KcXDCU" and .//span[text()="Place Order"]]');
        this.mobileInput = page.locator('//input[@class="c3Bd2c yXUQVt"]');
        this.requestOtpBtn = page.locator('//button[@class="dSM5Ub Kv3ekh KcXDCU"]');
        //this.loginErrorMsg = page.locator('//*[contains(text(),"Please enter valid")]');
        this.errorPage = page.locator('//div[text()="Unfortunately the page you are looking for has been moved or deleted"]');

    }
    //Navigate to url
    async navigateToHome() {
        await this.page.goto('https://www.flipkart.com')
    }
    //Validate the home page
    async validateHomePage() {
        //await this.page.waitForTimeout(30000);
        await expect(this.logo).toBeVisible();
        await expect(this.login).toBeVisible();
        await expect(this.searchBox).toBeVisible();
    }

    //search Product
    async searchProduct(productName) {
        await this.searchBox.fill(productName);
        await this.searchBox.press('Enter');
    }
    async validateSearchResults() {
        await expect(this.products.first()).toBeVisible();

    }
    //new Page
    async clickFirstProduct(context) {

        const [newPage] = await Promise.all([
            context.waitForEvent('page'),
            this.products.first().click()
        ]);

        await newPage.waitForLoadState();

        return newPage;
    }
    async validateProductDetails() {
        await expect(this.productName).toBeVisible();
        await expect(this.productPrice).toBeVisible();
        await expect(this.productImage).toBeVisible();
        await expect(this.productDescription).toBeVisible();
    }

    // async scrollDownToElement(){
    //     await this.scrollDown()
    // }
    async addProductToCart() {
       const AddCart = this.page.locator('//div[@class="css-175oi2r" and @style="align-items: center; justify-content: center; z-index: 2; border-color: rgb(214, 214, 214); height: 44px; width: 44px; border-radius: 12px; border-width: 1px;"]')
        await this.addToCartIcon.click();

    }

    async openCart() {

        await this.cartIcon.click();

    }

    async validateCartPage() {

        await expect(this.placeOrderBtn).toBeVisible();

    }
    //incorrect product name
    async searchInvalidProduct(text) {

        await this.searchBox.fill(text);
        await this.searchBox.press('Enter');

    }

    // async validateNoResults() {

    //     await expect(this.noResultsMsg).toBeVisible();

    // }

    async clickPlaceOrder() {

        await this.placeOrderBtn.click();

    }
    //invalid mobile number
    async validateLoginPrompt() {

        await expect(this.mobileInput).toBeVisible();

    }

    async loginWithInvalidMobile(number) {

        await this.mobileInput.fill(number);
        await this.requestOtpBtn.click();

    }

    async validateLoginError() {

        await expect(this.loginErrorMsg).toBeVisible();

    }

    async openInvalidURL() {

        await this.page.goto('https://www.flipkart.com/invalidpage');

    }

    async validateErrorPage() {

        await expect(this.errorPage).toBeVisible();

    }

}


module.exports = Flipkartapp;

