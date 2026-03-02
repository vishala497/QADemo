const { test } = require('@playwright/test');
const LoginPage = require('../pages/searchflight');

test.describe('Flight booking end to end scenarios', () => {

    test('login to cleartrip', { tag: ['@TC001'] }, async ({ page }) => {


        const loginPage = new LoginPage(page);

        await loginPage.navigateToHome();
        await loginPage.closeTheTab();
        await loginPage.SelectFurtureDate();
        await loginPage.validateTheLocation('Mumbai, IN - Chatrapati Shivaji Airport (BOM)', 'New Delhi, IN - Indira Gandhi Airport (DEL)');
        await loginPage.searchingForFlights();
        await loginPage.checkOnApplyFliter();
        await loginPage.clickOnNonstop();
        await loginPage.checkTheBaggage();
        await loginPage.bookTheFlight();
        await loginPage.clickOnSelect();
        await loginPage.clickOnContinue();
        //await loginPage.clickOnApplyCoupon();
        await loginPage.continueTheBooking();
        await loginPage.clickOnContinueToSelectSeat();
        await loginPage.clickOnSkipAdd();
        await loginPage.AddContactDetails('7602457234', 'abc@getMaxListeners.com');
        await loginPage.fillTheTravellerDetails('sandya', 'rani');

    });

})