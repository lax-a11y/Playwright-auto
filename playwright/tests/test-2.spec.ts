import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.amazon.in/');
  await page.getByRole('button', { name: 'Open All Categories Menu' }).click();
  await page.getByRole('button', { name: 'Fire TV' }).click();
  await page.getByRole('link', { name: 'See all Fire TV devices' }).nth(1).click();
  await page.getByRole('link', { name: 'Fire TV Stick HD', exact: true }).click();
  await page.goto('https://www.amazon.in/dp/B0CQN2BHW8/?_encoding=UTF8&ref_=cct_cg_SIGNBOLP_3a1&pf_rd_p=1b54ac19-93db-494d-8146-77fb68c57d21&pf_rd_r=B2H08SMXXSRQMVMSKS6F');
  await expect(page.getByText('Amazon Fire TV Stick HD (')).toBeVisible();
});