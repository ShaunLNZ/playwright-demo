import { expect, test } from '@playwright/test';
import path from 'path';
import Dashboard from '../pages/Dashboard';

test.use({
  storageState: path.resolve(__dirname, '../adminADMIN_USERNAMENorthwind.json'),
});

type SummaryResponse = {
  Amount: number;
  AverageDaysPastDue: number;
};

test('admin sees Northwind dashboard summary matching the summary service', async ({
  page,
  baseURL,
}) => {
  if (!baseURL) {
    throw new Error('Playwright baseURL must be configured for the dashboard test.');
  }

  const summaryResponsePromise = page.waitForResponse((response) =>
    response.url().includes('/api/collection/summary'),
  );

  await page.goto('/accounts-receivable/dashboard');

  await expect(page).toHaveURL(/\/accounts-receivable\/dashboard$/);

  const summaryResponse = await summaryResponsePromise;
  expect(summaryResponse.ok()).toBe(true);

  const summary = (await summaryResponse.json()) as SummaryResponse;
  const dashboard = new Dashboard(page);
  const displayedOverdueBalance = Number(
    (await dashboard.overdueBalanceValue.innerText()).replace(/[^0-9.-]/g, ''),
  );

  expect.soft(displayedOverdueBalance, "Verify Overdue Balance").toBe(summary.Amount);
  await expect.soft(dashboard.averageDaysLateValue, "Verify Average Days Late").toHaveText(
    String(summary.AverageDaysPastDue),
  );
});
