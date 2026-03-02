// import { expect } from "@playwright/test";

// class Holiday {
//     constructor(page) {
//         this.page = page;
//         this.closePage = page.locator('//*[@class=" c-pointer c-neutral-900"]');
//         this.holidays = page.locator('//p[@class="sc-gEvEer iYgvES" and text()="Holidays"]');
//         this.search = page.locator('//p[@class="CaptionCont SelectBox search"]');
//         this.enterDestination = page.locator('//input[@class="search-txt"]');
//         this.selectDestiny = page.locator('//ul[@class="options"]//label[normalize-space()="Thailand"]');
//         // this.selectRating = page.locator('(//div[@class="rating-box"]//i[contains(@class,"icon-star")])[5]');
//         // this.flight = page.locator('(//label[@class="form-check-label is-flex align-items-center mar-x-3 no-margin-left"])[1]');
//         // this.searchFilter = page.locator('(//input[@value="Search"])[1]');
//         //this.selectDepature = page.getByRole('link').nth(4).click();
//         this.selectDepature = page.locator('(//a[@class="anchor-absolute"])[1]');
//         // this.enquireButton = page.locator('//button[@id="myBtn1"]');
//         this.enquireButton = page.getByRole('button', { name: 'Enquire Now' });

//         //enquiry form
//         this.travelMonth = page.locator('select[name="00N5i00000UHOeE"]').selectOption('August');
//         this.travelArea = page.locator('#myModal iframe').contentFrame().getByLabel('Choose Your Destination :').selectOption('Dubai');
//         this.noOfPeoples = page.locator('#myModal iframe').contentFrame().getByPlaceholder('Adult');
//         this.name = page.locator('#myModal iframe').contentFrame().getByRole('textbox', { name: 'Name :' });
//         this.number = page.locator('#myModal iframe').contentFrame().getByRole('textbox', { name: 'Phone Number :' });
//     }

//     async navigateToHome() {
//         await this.page.goto('https://www.cleartrip.com');
//     }
//     async closeTheTab() {
//         await this.closePage.click()
//     }
//     async navigateToHolidays() {
//         await this.holidays.click();
//     }
//     async searchForDestination(destinationName) {
//         await this.search.click();
//         await this.enterDestination.fill(destinationName);
//         await this.enterDestination.press('Enter');
//         await this.selectDestiny.click();
//     }
//     // async applyFilters() {
//     //     await this.selectRating.click();
//     //     await this.flight.click();
//     //     await this.searchFilter.click();
//     // }
//     async selectTheDestiny() {
//         await this.selectDepature.click();
//     }


// //     async selectTheDestiny() {
// //     const packageOption = this.page.locator(
// //         '//p[normalize-space()="4N Thailand : Fixed Departure"]'
// //     ).first();

// //    // await packageOption.waitFor({ state: 'visible', timeout: 15000 });
// //     await packageOption.scrollIntoViewIfNeeded();
// //     await packageOption.click();
// // }
// async enquireTheTrip(){
//     await this.enquireButton.click();
// }
// async FillTheEnquiryForm(){
//     await this.travelMonth.fill('month', 'area', 'totalPeoples', 'PersonName', 'phoneNumber');
//     await this.travelMonth.press('Enter');

//     await this.travelArea.fill();
//     await this.travelArea.press('Enter');

//     await this.noOfPeoples.fill();
//     await this.noOfPeoples.press('enter');

//     await this.name.fill();
//     await this.name.press('Enter');

//     await this.number.fill();
//     await this.number.press();


// }
// }

// module.exports = Holiday;



import { expect } from "@playwright/test";

class Holiday {
    constructor(page) {
        this.page = page;

        this.closePage = page.locator('//*[@class=" c-pointer c-neutral-900"]');
        this.holidays = page.locator('//p[text()="Holidays"]');
        this.search = page.locator('//p[@class="CaptionCont SelectBox search"]');
        this.enterDestination = page.locator('//input[@class="search-txt"]');
        this.selectDestiny = page.locator('//ul[@class="options"]//label[normalize-space()="Thailand"]');
        this.selectDepature = page.locator('(//a[@class="anchor-absolute"])[1]');
        this.enquireButton = page.getByRole('button', { name: 'Enquire Now' });

        // iframe reference (IMPORTANT)
        this.frame = page.frameLocator('#myModal iframe');

        // Enquiry form fields (DO NOT call selectOption here)
        this.travelMonth = this.frame.locator('select[name="00N5i00000UHOeE"]');
        this.travelArea = this.frame.getByLabel('Choose Your Destination :');
        this.noOfPeoples = this.frame.getByPlaceholder('Adult');
        this.name = this.frame.getByRole('textbox', { name: 'Name :' });
        this.number = this.frame.getByRole('textbox', { name: 'Phone Number :' });
        this.checkBox = this.frame.getByRole('checkbox', { name: 'By clicking on submit, you' });
        this.captchaFrame = this.frame.frameLocator('iframe[title="reCAPTCHA"]');
        this.robotCheckbox = this.captchaFrame.getByRole('checkbox', { name: "I'm not a robot" });
        this.submit = this.frame.getByRole('button', { name: 'Submit Now' });
    }

    async navigateToHome() {
        await this.page.goto('https://www.cleartrip.com');
    }

    async closeTheTab() {
        await this.closePage.click();
    }

    async navigateToHolidays() {
        await this.holidays.click();
    }

    async searchForDestination(destinationName) {
        await this.search.click();
        await this.enterDestination.fill(destinationName);
        await this.enterDestination.press('Enter');
        await this.selectDestiny.click();
    }

    async selectTheDestiny() {
        await this.selectDepature.click();
    }

    async enquireTheTrip() {
        await this.enquireButton.waitFor({ state: 'visible' });
        await this.enquireButton.click();
    }

    async FillTheEnquiryForm(month, area, totalPeoples, personName, phoneNumber) {

        // Select dropdowns properly
        await this.travelMonth.selectOption({ label: month });
        await this.travelArea.selectOption({ label: area });

        // Fill inputs
        await this.noOfPeoples.fill(totalPeoples);
        await this.name.fill(personName);
        await this.number.fill(phoneNumber);
        await this.checkBox.check();
        await this.robotCheckbox.waitFor({ state: 'visible', timeout: 15000 });
        await this.robotCheckbox.click();
        await this.submit.click();

    }

}

module.exports = Holiday;