import { test, expect } from '@playwright/test';

test('login page renders and accepts form input', async ({ page }) => {
  await page.goto('/login');
  await expect(page.getByRole('heading', { name: 'Campus IT Service Desk' })).toBeVisible();
  await page.getByLabel('University email').fill('student@campus.ac.uk');
  await page.getByLabel('Password').fill('Password123!');
  await expect(page.getByRole('button', { name: 'Sign in' })).toBeEnabled();
});
