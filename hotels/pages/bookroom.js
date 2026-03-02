import { expect } from "@playwright/test";

class bookRoom {
    constructor(page) {
        this.page = page;
        this.closePage = page.locator('//*[@class=" c-pointer c-neutral-900"]');
        this.hotels = page.locator('//p[text()="Hotels"]');
        this.enterLocation = page.locator('//input[@class="sc-fxwrCY jPFQnM fs-16 lh-24 fw-500 "]');
        this.calender = page.locator('//div[@class="sc-aXZVg eJFhSz mr-2"]');
        this.entryDate = page.locator('(//div[text()="12"])[2]');
        this.vacateDate = page.locator('(//div[text()="15"])[2]');
        this.persons = page.locator('(//div[@class="c-inherit flex flex-1 flex-nowrap fs-16 fw-500 card-price"])[3]');
        this.quickSelect = page.locator('//p[@class="sc-fqkvVR jJpeiQ p-2 c-neutral-700"]/following::li[text()="1 Room, 1 Adult"]');
        this.searchHotels = page.locator('//p[@class="sc-gEvEer dtOwVR" and text()="Search hotels"]');
        //All Filters
        //recommended filter
        this.recommendedFliter = page.locator('//p[@class="sc-fqkvVR jJpeiQ flex flex-row flex-middle" and text()="Sort by: Recommended"]');
        this.selectRecommendedFliter = page.locator('//p[@class="sc-fqkvVR bwtGcK" and text()="Price: High to Low"]');
        this.applyRecommended = page.locator('(//h4[@class="sc-fqkvVR gcTwZn"])[2]');

        //Deals filter
        this.dealsFilter = page.locator('//div[@class="sc-fqkvVR jJpeiQ sc-1a76f1db-1 ml-3"]//following::span[text()="Luxury deals"]');


        //star Category
        this.categoryFilter = page.locator('(//p[text()="Star category"]/following::div[@class="sc-aXZVg kXvGJH sc-a2a42b8d-0 dNQnWR ml-2 flex flex-middle"])[1]');
        this.selectCategoryFilter = page.locator('(//div[@class="sc-aXZVg dkPwzy c-pointer"])[1]');
        this.applyCategory = page.locator('//button[@class="sc-kAyceB ZTUrw"]');

        //location filter
        this.locationFilter = page.locator('//div[@class="sc-aXZVg gFXWRY flex"]/following::p[text()="Location"]');
        // this.selectLocationFilter = page.locator('//p[@class="sc-fqkvVR jJpeiQ tt-ellipsis c-pointer" and text()="Andheri East"]');
        this.selectLocationFilter = page.locator('//p[normalize-space()="Andheri East"]');
        this.applyLocation = page.locator('//button[@class="sc-kAyceB ZTUrw"]');


        //select hotel
        this.selectHotel = page.locator('//span[@class="sc-fqkvVR hDWMSz" and text()="Lemon Tree Premier, Mumbai International Airport"]');

        //selectRoom
        this.selectRoom = this.page.locator('//button[@class="sc-kAyceB jnQIXr ml-4 px-2"]/following::h4[@class="sc-fqkvVR gcTwZn" and text()="Select room"]');
        this.executiveRoom = this.page.getByRole('button', { name: 'Book' }).nth(5);

        //guest details
        this.selectgender = page.locator('//p[@class="sc-fqkvVR jJpeiQ" and text()="Mrs."]');
        this.firstName = page.locator('//input[@id="firstName"]');
        this.lastName = page.locator('//input[@id="lastName"]');
        this.mobileNumber = page.locator('//input[@id="phoneNumber"]');
        this.email = page.locator('//input[@id="email"]');
        this.continuePayment = page.locator('//h4[text()="Continue to payment"]');



    }

    async navigateToHome() {
        await this.page.goto('https://www.cleartrip.com');
    }
    async closeTheTab() {
        await this.closePage.click()
    }
    async navigateToHotels() {
        await this.hotels.click();
    }
    async enterLoacalityAndLandmark(locationName) {
        await this.enterLocation.fill(locationName)
        await this.enterLocation.press('Enter')

        const location = this.page.locator(`(//p[@class="sc-fqkvVR egyMhF tt-ellipsis fw-500 c-pointer" and text()="${locationName}"])[1]`);
        await location.click();
    }
    async clickOnCalender() {
        await this.calender.click();
        await this.entryDate.click();
        await this.vacateDate.click();
    }
    async selectThePersons() {
        await this.persons.click();
        await this.quickSelect.click();
    }
    async searchForHotels() {
        await this.searchHotels.click();
    }
    async applyRecommendedFliter() {
        await this.recommendedFliter.click();
        await this.selectRecommendedFliter.click()
        await this.applyRecommended.click();
    }
    async applyDealsFilter() {
        await this.dealsFilter.click();
        // await this.selectDealsFilter.click();
        // await this.applyDeals.click();
    }
    async applyStarCategoryFilter() {
        await this.categoryFilter.click();
        await this.selectCategoryFilter.click();
        await this.applyCategory.click();
    }

    async applyLocationFilter() {
        await this.locationFilter.click();
        await this.selectLocationFilter.click();
        await this.applyLocation.click();
    }

    async selectTheHotel() {

        const popupPromise = this.page.waitForEvent('popup');

        await this.selectHotel.click();

        const newPage = await popupPromise;

        await newPage.waitForLoadState();

        this.page = newPage;
    }


    // async selectTheRoom() {

    //     // const selectRoom = this.page.locator('(//h4[@class="sc-fqkvVR gcTwZn"])[2]');

    //     await this.selectRoom.click();
    // }

    async selectTheRoom() {

        const selectRoomBtn = this.page.getByRole('button', { name: 'Select room' });
        await selectRoomBtn.click();
    }
    async bookTheRoom() {

        const bookBtn = this.page.getByRole('button', { name: 'Book' }).nth(5);

        const [newPage] = await Promise.all([
            this.page.waitForEvent('popup'),
            bookBtn.click()
        ]);

        await newPage.waitForLoadState();
        this.page = newPage;
    }


    async enterGuestDetails(enterFirstName, enterLastName, enterMobileNumber, enterEmail) {
        await this.selectgender.click();
        await this.firstName.fill(enterFirstName);
        await this.firstName.press('Enter');

        await this.lastName.fill(enterLastName);
        await this.lastName.press('Enter');

        await this.mobileNumber.fill(enterMobileNumber);
        await this.mobileNumber.press('Enter');

        await this.email.fill(enterEmail);
        await this.email.press('Enter');

        await this.continuePayment.click();
    }

}
module.exports = bookRoom;





















