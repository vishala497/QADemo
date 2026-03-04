const { test, context } = require('@playwright/test');
const QAdemo = require('../pages/qademo');

test.describe('QAdemo end to end scenarios', () => {
    test('navigate to url', {tag: ['@smoke']}, async({page}) =>{
        const qademo = new QAdemo(page)

        await qademo.navigateToHome();
        await qademo.selectTheCard();
        await qademo.removeAds();
    })
    test('Select the elements', {tag: ['@regression']}, async({page}) =>{
         const qademo = new QAdemo(page)

        await qademo.navigateToHome();
        await qademo.selectTheCard();
        await qademo.selectTheElements();

    })
})