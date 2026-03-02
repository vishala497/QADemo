import { expect } from "@playwright/test";

class loginPage {

    constructor(page) {

        this.page = page;

        this.oneWayRadioBtn = page.locator('//input[@id="oneway"]');
        this.closePage = page.locator('//*[@class=" c-pointer c-neutral-900"]');
        this.dropDown = page.locator('//span[@class="fw-500 fs-16 ml-2"]/following::span[@class="ml-1 flex"]');
        //this.dropDown = page.locator('//span[@class="fw-500 fs-16 ml-2"]/following::*[@stroke-linecap="round"][1]');
        this.dropDownSelect = page.locator('//p[text()="Adults"]/following::button[@class="bn c-pointer"][1]');
        this.selectSeats = page.locator('//p[text()="Business class"]');
        this.whereFrom = page.locator('//input[@placeholder="Where from?"]');
        this.whereTo = page.locator('//input[@placeholder="Where to?"]');
        this.searchFlight = page.locator('//h4[text()="Search flights"]');
        //this.flightCards = page.locator('//div[@class="sc-aXZVg dczbns mb-2 bg-white"]');
        //this.selectDate = page.locatot('//p[text()="Fri, 20 Feb"]');
        this.book = page.locator('//p[text()="Air India Express"]/following::h4[contains(@class,"sc-gEvEer") and normalize-space()="Book"][1]');
        this.applyFliter = page.locator('(//input[contains(@class,"lblvVE")])[1]');



    }

    async navigateToHome() {

        await this.page.goto('https://www.cleartrip.com/flights');

    }

    async closeTheTab() {
        await this.closePage.click()
    }
    async selectOneWayTrip() {

        //     await this.oneWayRadioBtn.waitFor({ state: 'visible' });

        await this.oneWayRadioBtn.click();
        //     //await page.waitForTimeout(30000);
    }
    async selectTheDropdownList() {
        await this.dropDown.click();
        await this.dropDownSelect.click();
        // await this.selectSeats.click();
    }

    async validateTheLocation(fromLocation, toLocation) {

        await this.whereFrom.fill(fromLocation);

        const fromCityOption = this.page.locator(`//p[contains(text(),"${fromLocation}")]`).first();
        await fromCityOption.click();

        await this.whereTo.fill(toLocation);

        const toCityOption = this.page.locator(`//p[contains(text(),"${toLocation}")]`).first();
        await toCityOption.click();
    }






    async validateTheLocation(fromLocation, toLocation) {
        await this.whereFrom.fill(fromLocation);
        await this.whereFrom.press('Enter');

        await this.whereTo.fill(toLocation);
        await this.whereTo.press('Enter');
    }
    async searchingForFlights() {
        await this.searchFlight.click()
    }
    // async selectTheDate(){
    //     await this.selectDate.click();
    // }

    async clickOnBook(){
        await this.book.click();
    }

    async checkOnApplyFliter(){
        await this.applyFliter.click();
    }



}


module.exports = loginPage;
