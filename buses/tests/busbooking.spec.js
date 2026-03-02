const { test } = require('@playwright/test');
const BusBooking = require('../pages/busbooking');

test.describe('Bus Booking end to end scenarios', () => {

    test('login to bus', { tag: ['@TC001'] }, async ({ page }) => {

        const busbooking = new BusBooking(page);

        await busbooking.navigateToHome();
        await busbooking.closeTheTab();
        await busbooking.navigateToBuses();
        await busbooking.enterLocationDetails('Delhi', 'Jaipur');
        await busbooking.selectTheDate();
        await busbooking.selectTheSeat();
        await busbooking.selectTheLocation();
        await busbooking.enterTravellerDetails('rama', 'devi', '26');
        await busbooking.travelDetails('9959212982', 'abcd12@getMaxListeners.com');
        await busbooking.continueToPayment();
    });
})