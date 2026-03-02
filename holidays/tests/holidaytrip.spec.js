// const { test } = require('@playwright/test');
// const Holiday = require('../pages/holidaytrip');

// test.describe('Holiday trip end to end scenarios', () => {
//     //Navigate to home page in hotels
//     test('login to holiday', { tag: ['@TC001'] }, async ({ page }) => {
//         const holiday = new Holiday(page)

//         await holiday.navigateToHome();
//         await holiday.closeTheTab();
//         await holiday.navigateToHolidays();
//         await holiday.searchForDestination('Thailand');
//         //await holiday.applyFilters();
//         await holiday.selectTheDestiny();
//         await holiday.enquireTheTrip();
//         await holiday.FillTheEnquiryForm('August', 'Dubai', '2', 'sirisha', '9989212982');

//     });
// })



const { test } = require('@playwright/test');
const Holiday = require('../pages/holidaytrip');

test.describe('Holiday trip end to end scenarios', () => {

    test('login to holiday', { tag: ['@TC001'] }, async ({ page }) => {

        const holiday = new Holiday(page);

        await holiday.navigateToHome();
        await holiday.closeTheTab();
        await holiday.navigateToHolidays();
        await holiday.searchForDestination('Thailand');
        await holiday.selectTheDestiny();
        await holiday.enquireTheTrip();

        await holiday.FillTheEnquiryForm(
            'August',
            'Dubai',
            '2',
            'sirisha',
            '9989212982'
        );
    });
});