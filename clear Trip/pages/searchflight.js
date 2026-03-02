import { expect } from "@playwright/test";

class loginPage {

    constructor(page) {

        this.page = page;
        this.closePage = page.locator('//*[@class=" c-pointer c-neutral-900"]');
        this.whereFrom = page.locator('//input[@placeholder="Where from?"]');
        this.whereTo = page.locator('//input[@placeholder="Where to?"]');
        this.calender = page.locator('//div[@class="sc-aXZVg dSvAMK mr-2 mt-1"]');
        this.selectDate = page.locator('(//div[@class="p-1 day-gridContent fs-14 fw-500 flex flex-middle flex-column flex-center flex-top"and text()="12"])[2]');
        this.searchFlight = page.locator('//h4[text()="Search flights"]');
        this.applyFliter = page.locator('//input[contains(@class,"lblvVE")]/following::p[text()="Mumbai,Chatrapati Shivaji Airport(BOM)"][1]');
        this.nonstop = page.locator('//p[normalize-space()="Non Stop"]');
        this.bookFlight = page.locator('(//button[@class="sc-jXbUNg ieHWRs w-100p"]/following::h4[@class="sc-gEvEer AHmHT" and text()="Book"])[2]');
        this.baggage = page.locator('//p[@class="sc-gEvEer ibdVph c-pointer"and text()="Include check-in baggage"]');
        this.selectYourFare = page.locator('//button[contains(@class,"bcIzeK")]/following::h4[normalize-space()="Select"][1]');
        this.continue = page.locator('//div[@class="sc-aXZVg ibgoAF" and normalize-space()="Continue"]');
        //this.continueToBooking = page.locator('//div[@class="sc-aXZVg ibgoAF"and h4[text()="Continue"]]');
        //this.applyCoupon = page.locator('(//div[@class="sc-aXZVg bflckb flex flex-between flex-middle"]/following::p[@class="sc-gEvEer chtOth"])[4]');
        //this.applyCoupon = page.locator('(//div[contains(@class,"flex-column")] [.//text()[contains(.,"Coupon")]] //div[contains(@class,"flex-between")])[5]');
        this.continueToBooking = page.locator('(//div[@class="sc-aXZVg ibgoAF"])[5]');
        this.continueBookSeat = page.locator('//h4[text()="Continue"]');
        this.skipAdd = page.locator('//p[text()="Skip add ons"]');
        this.mobileInput = page.locator('//input[@class="sc-kOHTFB currXt fs-16 fw-500 lh-24 pl-2"]');
        this.email = page.locator('//label[@class="sc-dtBdUo gABsnx"]');
        this.continueTotravellerDetails = page.locator('//p[text()="Continue"]');
        this.selectGender = page.locator('//p[text()="Female"]');
        this.firstName = page.locator('//input[@placeholder="First & middle name (Given name)"]');
        this.lastName = page.locator('//input[@placeholder="Last name (Surname)"]');

    }
    async navigateToHome() {

        await this.page.goto('https://www.cleartrip.com');

    }
    async closeTheTab() {
        await this.closePage.click()
    }
    async SelectFurtureDate() {
        await this.calender.click();
        await this.selectDate.click();
    }
    async validateTheLocation(fromLocation, toLocation) {

        await this.whereFrom.fill(fromLocation);
        await this.whereFrom.press('Enter')

        const fromCityOption = this.page.locator(`//p[contains(text(),"${fromLocation}")]`).first();
        await fromCityOption.click();

        await this.whereTo.fill(toLocation);

        const toCityOption = this.page.locator(`//p[contains(text(),"${toLocation}")]`).first();
        await toCityOption.click();
    }

    async searchingForFlights() {
        await this.searchFlight.click()
    }
    async checkOnApplyFliter() {
        await this.applyFliter.click();
    }
    async clickOnNonstop() {
        await this.nonstop.click()
    }
    async checkTheBaggage() {
        await this.baggage.click();
    }

    async bookTheFlight() {
        await this.bookFlight.click();
    }

    async clickOnSelect() {
        await this.selectYourFare.click()
    }
    async clickOnContinue(context) {
            const [newPage] = await Promise.all([
            context.waitForEvent('page'),
            this.continue.first().click()
        ]);

        await newPage.waitForLoadState();

        return newPage;
    }
        // async clickOnApplyCoupon(){
    //     await this.applyCoupon.click()

    //     }
    async continueTheBooking() {
        await this.continueToBooking.click();
    }
    async clickOnContinueToSelectSeat() {
        await this.continueBookSeat.click();
    }
    async clickOnSkipAdd() {
        await this.skipAdd.click();
    }
    async AddContactDetails(mobileNumber, enterEmail) {
        await this.mobileInput.fill(mobileNumber);
        await this.mobileInput.press('Enter');
        await this.email.fill(enterEmail);
        await this.email.press('Enter');
        await this.continueTotravellerDetails.click()
    }
    async fillTheTravellerDetails(enterFirstName, enterLastName) {
        await this.selectGender.click();
        await this.firstName.fill(enterFirstName);
        await this.firstName.press('Enter');

        await this.lastName.fill(enterLastName);
        await this.lastName.press('Enter');
    }


}

module.exports = loginPage;