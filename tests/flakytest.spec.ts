import { test, expect } from '@playwright/test';

test('flaky test', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/register');
  await page.locator('#small-searchterms').click();
  await page.locator('#small-searchterms').fill('laptop');
  await page.waitForTimeout(10000)
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page.getByRole('link', { name: 'Tricentis Demo Web Shop' })).toBeVisible();
  await expect(page.locator('body')).toContainText('Computers');
});

// npx playwright test tests/flakytest.spec.ts --headed --retries=3