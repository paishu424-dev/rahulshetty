//import {test, expect} from ('@playwright/test');
  const {test, expect } = require ('@playwright/test');

test('First Playwright test', async({page})=>
{
   await page.goto("https://google.com");
   console.log (await page.title());
   await expect(page).toHaveTitle("Google");
});

 // This is optional no need to add this every time
test.only('Browser context playwright test', async({browser})=>
{
   const context = await browser.newContext();
   const page = await context.newPage();
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   const username = page.locator("//input[@name = 'username']");
   const password = page.locator("//input[@name = 'password']");
   const SignButton = page.locator("#signInBtn");
   const CardTitles = page.locator(".card-body a");
   console.log(await page.title());
   await username.fill("rahulshettyacademy");
   await password.fill("Learning@830$3mK2");
   await page.locator("#signInBtn").click();
  //console.log(await page.locator("[style*='block']").textContent());
  console.log(await CardTitles.first().textContent());
  console.log(await CardTitles.nth(1).textContent());
  const allTitles = await CardTitles.allTextContents();
  console.log(allTitles);
  //await expect(page.locator("[style*='block']")).toContainText("Incorrect username/password");
  //await page.pause();
});
