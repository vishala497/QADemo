const { test, expect } = require('@playwright/test');
const FlipkartPage = require('../pages/flipkartapp');

test.describe('Flipkart End-to-End Scenarios', () => {

    // Positive Test Case 1
    test('TC001 - Validate Home Page', { tag: [ '@positive'] }, async ({ page }) => {

        const flipkart = new FlipkartPage(page);
        await flipkart.navigateToHome();
        await flipkart.validateHomePage();

         
    });
     // Negative Test Case 10
     test('TC010 - Invalid URL', async ({ page }) => {

        const flipkart = new FlipkartPage(page);

        await flipkart.openInvalidURL();
        await flipkart.validateErrorPage();

    });

   

    // Positive Test Case 2
    test('TC002 - Search valid product', { tag: ['@positive'] }, async ({ page }) => {

        const flipkart = new FlipkartPage(page);

        await flipkart.navigateToHome();
        await flipkart.searchProduct('iphone 15');
        await flipkart.validateSearchResults();

    });

    // Positive Test Case 3
    test('TC003 - Validate Product Details Page', { tag: ['@regression'] }, async ({ page, context }) => {

        const flipkart = new FlipkartPage(page);

        await flipkart.navigateToHome();
        await flipkart.searchProduct('iphone 15');

        const newPage = await flipkart.clickFirstProduct(context);

        const productPage = new FlipkartPage(newPage);

        await productPage.validateProductDetails();

    });

    // Positive Test Case 4,5
    test('TC004 - Add product to cart', { tag: ['@positive'] }, async ({ page, context }) => {

        
        const flipkart = new FlipkartPage(page);

        await flipkart.navigateToHome();
        await flipkart.searchProduct('iphone');

        const newPage = await flipkart.clickFirstProduct(context);

        const productPage = new FlipkartPage(newPage);

        await productPage.addProductToCart();
        await productPage.openCart();
        await productPage.validateCartPage();

    });

    //Negative Test Case 6,7
    test('TC006 - Search invalid product', { tag: ['@negative'] }, async ({ page }) => {

        const flipkart = new FlipkartPage(page);

        await flipkart.navigateToHome();
        await flipkart.searchInvalidProduct('@@@###');
        //await flipkart.validateNoResults();

    });

    // Negative Test Case 8
    test('TC008 - Checkout without login', { tag: ['@negative'] }, async ({ page, context }) => {

        const flipkart = new FlipkartPage(page);

        await flipkart.navigateToHome();
        await flipkart.searchProduct('iphone');

        const newPage = await flipkart.clickFirstProduct(context);

        const productPage = new FlipkartPage(newPage);

        await productPage.addProductToCart();
        await productPage.openCart();

        await productPage.clickPlaceOrder();
        await productPage.validateLoginPrompt();

    });

    // Negative Test Case 9
    test('TC009 - Invalid Login', { tag: ['@negative'] }, async ({ page }) => {

        const flipkart = new FlipkartPage(page);

        await flipkart.navigateToHome();
        await flipkart.clickPlaceOrder();   // go to login flow
        await flipkart.validateLoginPrompt();
        await flipkart.loginWithInvalidMobile('123676');
        await flipkart.validateLoginError();

    });

   

});
