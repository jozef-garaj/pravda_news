import { test, expect } from '@playwright/test';


test('has title', async ({ page }) => {
  await page.goto('https://www.pravda.sk/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Pravda/);

  // clicks on "Súhlasím" (I agree)
await page.getByText('Súhlasím').first().click();

  // clicks on "Najnovšie správy" (recent news)
await page.getByRole('link', { name: 'Najnovšie správy' }).click();

});

