import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

const { Given, Then } = createBdd();

Given('I open the home page', async ({ page }) => {
  await page.goto('/');
});

Then('the page title should be visible', async ({ page }) => {
  await expect(page).toHaveTitle(/.+/);
});
