import { expect } from "@playwright/test";

class BusBooking {
    constructor(page) {
        this.page = page;

        this.closePage = page.locator('//*[@class=" c-pointer c-neutral-900"]');
        this.buses = page.locator('//p[@class="sc-gEvEer iYgvES" and text()="Buses"]');
        this.leaveFrom = page.locator('//input[@placeholder="Leaving from?"]');
        this.selectFrom = page.locator('//p[@class="sc-gEvEer kdZUgb" and text()="Delhi"]');
        this.goingTo = page.locator('//input[@placeholder="Going to?"]');
        this.selectTo = page.locator('//p[@class="sc-gEvEer kdZUgb" and text()="Jaipur"]');
        this.calender = page.locator('//div[@class="w-70p"]');
        this.selectDate = page.locator('//button[@class="rdp-button_reset rdp-button rdp-day" and text()="28"]')
        this.searchBuses = page.locator('//button[@class="btn-wrapper ml-4 w-50p primary-orange-bg" and text()="Search Buses"]');
        this.selectSeatBtn = page.locator('(//button[@class="sc-dcJsrY itZaiI"])[1]');
        this.selectSeat = page.locator('canvas');
        this.pickUp = page.locator('//input[@id="Pick-up point"]');
        this.selectPickUp = page.locator('(//p[text()="Manju ka tila"])[1]');
        this.dropOff = page.locator('//input[@id="Drop-off point"]');
        this.selectDropOff = page.locator('//p[@class="sc-gEvEer kdZUgb" and text()="14 number pulia"]');
        this.continueBtn = page.locator('//button[@class="sc-dcJsrY eUWWto sc-9ea5e95a-0 lfvOeL"]');
        this.gender = page.locator('//p[@class="sc-gEvEer caysYx flex flex-middle mr-1 c-pointer" and text()="Female"]');
        // this.firstName = page.locator('//label[normalize-space()="First Name"]');
        // this.lastName = page.locator('//label[normalize-space()="Last Nmae"]');
        //  this.firstName = page.locator('#firstName_0');
        // this.lastName = page.locator('//input[@class="pt-4" and  @id="lastNmae_0"]');
        // this.ageNum = page.locator('#age_0');   //('//label[normalize-space()="Age"]');
        this.firstName = page.locator('#firstName_0');
        this.lastName = page.locator('#lastNmae_0');  
        this.age = page.locator('#age_0');
        this.email = page.locator('#email');//('//input[@placeholder="Email ID"]');
        this.mobileNumber = page.getByRole('textbox', { name: 'Enter mobile number' })      //locator('//input[@placeholder="Enter mobile number"]');
        //this.email = page.locator('//label[@class="fs-3 fw-500 c-neutral-500" and text()="Email ID"]');
        this.review = page.locator('//h4[text()="Review itinerary"]');
        this.continue = page.locator('//button[@class="sc-dcJsrY czbNFO"]');
    }

    async navigateToHome() {
        await this.page.goto('https://www.cleartrip.com');
    }

    async closeTheTab() {
        await this.closePage.click();
    }
    async navigateToBuses() {
        await this.buses.click();
    }
    async enterLocationDetails(fromName, toName) {
        await this.leaveFrom.fill(fromName);
        await this.leaveFrom.press('Enter');
        await this.selectFrom.click();

        await this.goingTo.fill(toName)
        await this.goingTo.press('Enter');
        await this.selectTo.click();

    }

    async selectTheDate() {
        await this.calender.click();
        await this.selectDate.click();
        await this.searchBuses.click();
    }
    async selectTheSeat() {
        await this.selectSeatBtn.click();
        await this.selectSeat.click({
            position: {
                x: 73,
                y: 252
            }
        });
    }
    async selectTheLocation() {
        await this.pickUp.click();
        await this.selectPickUp.click();
        await this.dropOff.click();
        await this.selectDropOff.click();
        await this.continueBtn.click();
    }

    // async enterTravellerDetails(first, last, age) {
    //     await this.gender.click();
    //     await this.firstName.fill(first);
    //     await this.firstName.press('Enter');

    //     await this.lastName.fill(last);
    //     await this.lastName.press('Enter');

    //     await this.ageNum.fill(age);
    //     await this.ageNum.press('Enter');
    // }

    async enterTravellerDetails(first, last, age) {

    await this.gender.click();

    // Wait for panel to fully load
    await this.page.waitForSelector('#firstName_0', { state: 'visible' });

    await this.firstName.click();
    await this.firstName.fill(first);

    await this.lastName.click();
    await this.lastName.fill(last);

    await this.page.waitForSelector('#age_0', { state: 'visible' });
    await this.age.fill(age);
}
    async travelDetails(phoneNumber, emailId) {
        await this.mobileNumber.fill(phoneNumber);
        await this.mobileNumber.press('Enter');
        await this.email.fill(emailId);
        await this.email.press('Enter');
        await this.review.click();
    }
    async continueToPayment() {
        await this.continue.click();
    }

}
module.exports = BusBooking;
