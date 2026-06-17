const { test, expect} = require('@playwright/test');
const { only } = require('node:test');

test('First playwright test',async ({browser}) =>
{

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    console.log(await page.title());
    await page.locator("#username").fill('rahulshettyacademy');
    await page.locator("#password").fill('Learning@830$3mK2');
    await page.locator("#signInBtn").click;
    // console.log(await page.locator("[style*='block']").textContent());
    // await expect(page.locator("[style*='block']")).toContainText("Incorrect"); 
    
    await username.fill('rahulshettyacademy');
    await password.fill('Learning@830$3mK2');
    await signInBtn.click();
    console.log(await error.textContent());
    await expect(error).toContainText("Incorrect");





});


test('browser playwright test',async ({page}) =>
{

    
await page.goto('https://google.com');
console.log(await  page.title());
   await expect(page).toHaveTitle("Google");    


});

test.only("UI controls",async ({page}) =>
{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const userName = page.locator("#username");
    const password = page.locator("#password");
    const signInBtn = page.locator("#signInBtn");
    const documentLink = page.locator("[href*='documents-request']");
    const dropdown = page.locator("select.form-control");
    await dropdown.selectOption("consult");
    await page.locator(".radiotextsty").last().click(); 
    await page.locator("#okayBtn").click();  
    console.log(await page.locator(".radiotextsty").last().isChecked());
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    await page.locator("#terms").click();
    await expect (page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy();
    await expect(documentLink).toHaveAttribute("class","blinkingText");
    // await page.pause();

    });

    


    
