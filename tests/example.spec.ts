import {test, expect} from '@playwright/test';

test('has title', async ({page}) => {
    await page.goto('https://playwright.dev/');

    // Expect a title "to contain" a substring.
    await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({page}) => {
    await page.goto('https://playwright.dev/');

    // Click the get started link.
    const link = page.locator('a[class=1234]')
    await page.getByRole('link', {name: 'Get started'}).click();
    await page.pause()
    // Expects page to have a heading with the name of Installation.
    await expect(page.getByRole('heading', {name: 'Installation'})).toBeVisible();
});

test('find the github', async ({page}) => {
    await page.goto('https://playwright.dev/');
    const githubLink = page.getByRole('link', {name: 'GitHub repository'});
    await expect(githubLink).toBeVisible();
});

test('find the discord', async ({page}) => {
    await page.goto('https://playwright.dev/');
    const discordLink = page.getByRole('link', {name: 'Discord server'});
    await expect(discordLink).toBeVisible();
});

test('find the switch', async ({page}) => {
    await page.goto('https://playwright.dev/');
    const themeToggle = page.getByRole('button', {name: 'Switch between dark and light'});
    await expect(themeToggle).toBeVisible();
});