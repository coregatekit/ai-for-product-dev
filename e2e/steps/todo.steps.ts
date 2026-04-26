import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

const { When, Then } = createBdd();

When('I add a todo with title {string}', async ({ page }, title: string) => {
  await page.getByTestId('todo-input').fill(title);
  await page.getByTestId('add-todo-button').click();
});

Then('I should see {string} in the todo list', async ({ page }, title: string) => {
  await expect(page.getByTestId('todo-item').filter({ hasText: title })).toBeVisible();
});
