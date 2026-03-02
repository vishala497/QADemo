const { test } = require('@playwright/test');
const BookRoom = require('../pages/bookroom');

test.describe('Hotel Room Booking end to end scenarios', () => {
    //Navigate to home page in hotels
    test('login to hotels',  {tag: ['@TC001'] }, async({page}) => {
        const bookroom = new BookRoom(page)

        await bookroom.navigateToHome();
        await bookroom.closeTheTab();
        await bookroom.navigateToHotels();
        await bookroom.enterLoacalityAndLandmark('Mumbai');
        await bookroom.clickOnCalender();
        await bookroom.selectThePersons();
        await bookroom.searchForHotels();
        await bookroom.applyRecommendedFliter();
        await bookroom.applyDealsFilter();
        await bookroom.applyStarCategoryFilter();
        await bookroom.applyLocationFilter();
        await bookroom.selectTheHotel();
        await bookroom.selectTheRoom();
        await bookroom.bookTheRoom();
        await bookroom. enterGuestDetails('swathi', 'sri', '9989657323', 'advcsd@gmail.com');

    });

});