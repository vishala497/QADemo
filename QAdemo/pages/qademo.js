import { expect } from "@playwright/test";

class QAdemo {
    constructor(page) {

        this.page = page;
        this.card = page.getByText('Elements');
        //select the lelements
        this.elements = page.locator('(//span[@class="pr-1"])[1]');
        this.textBox = page.getByRole('link', { name: 'Text Box' })//page.getByText('Text Box');
        //this. textBox = page.locator('(//li[@class="btn btn-light "])[1]')

    }
    async navigateToHome() {
        await this.page.goto('https://demoqa.com')
    }
    async selectTheCard() {
        await this.card.click()
    }
    // async removeAds() {
    //     await this.page.evaluate(() => {
    //         // Remove all iframes (DemoQA ads are inside iframe)
    //         document.querySelectorAll('iframe').forEach(el => el.remove());

    //         // Remove fixed ad containers
    //         document.querySelectorAll('.GoogleCreativeContainerClass')
    //             .forEach(el => el.remove());
    //     });
    // }
    // async selectTheElements(){
    //     await this.elements.click()
    //     await this.textBox.click()
    // }
    
 }

// module.exports = QAdemo;