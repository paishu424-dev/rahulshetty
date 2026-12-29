const { test, expect } = require('@playwright/test');

test('Verify OrangeHRM login page', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/');

    await expect(page).toHaveTitle(/OrangeHRM/);

    await expect(page.locator('input[name="username"]')).toBeVisible();

    await expect(page.locator('input[name="password"]')).toBeVisible();

    console.log('Login page verified successfully');

});