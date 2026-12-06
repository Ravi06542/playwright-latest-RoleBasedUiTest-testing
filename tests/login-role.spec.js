import {test, expect} from '@playwright/test'
import path from 'path';

test('Role based UI test', async ({page})=>{

    await page.goto('http://127.0.0.1:5500/index.html');

    //Heading
    await expect(page.getByRole('heading', {name: 'Login Page'})).toBeVisible();
    await page.waitForTimeout(1000);

    //fill eamil & password
    await page.getByLabel('Email').fill('test@test.com');
    await page.waitForTimeout(1000);

    await page.getByLabel('Password').fill('12345');
    await page.waitForTimeout(1000);

    //Select radio
    await page.getByRole('radio', {name:'Admin'}).check();
    await page.waitForTimeout(1000);

    //Checknox
    await page.getByRole('checkbox',{name: 'Remember me'}).check();
    await page.waitForTimeout(1000);

    //Click Login
    await page.getByRole('button', {name:'Login'}).click();
    await page.waitForTimeout(1000);

    //validate message
    await expect(page.getByText('Login successful!')).toBeVisible();
    await page.waitForTimeout(1000);

    //Placeholder
    await page.getByPlaceholder('Search').fill('Playwright');
    await page.waitForTimeout(1000);
});