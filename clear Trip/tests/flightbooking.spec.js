



const { test } = require('@playwright/test');
const LoginPage = require('../pages/flightbooking');

test.describe('Flight booking end to end scenarios', () => {

    test('login to cleartrip', { tag: ['@TC001'] }, async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigateToHome();
        await loginPage.closeTheTab();
        // await loginPage.clickOnLoginBtn();
        // await loginPage.enterLoginCredentials('8976579234')

    })

    test('switch to one way trip', { tag: ['@TC002'] }, async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigateToHome();
        await loginPage.closeTheTab();
        await loginPage.selectOneWayTrip();
         await loginPage.selectTheDropdownList();

    })

    // test('increase adult count', { tag: ['@TC003'] }, async ({ page }) => {
    //     await loginPage.selectTheDropdownList();
    // })

    test('enter valid cities From and To', { tag: ['@Tc004'] }, async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigateToHome();
        await loginPage.closeTheTab();

        await loginPage.validateTheLocation('mumbai', 'delhi');
        await loginPage.searchingForFlights();
        await loginPage.checkOnApplyFliter()
        //await loginPage.selectTheDate();
        //await loginPage.clickOnBook();
    });


})

