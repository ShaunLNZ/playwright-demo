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

type TopCustomerDebtResponse = {
  Client: string;
  Total: number;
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

  const topCustomersResponsePromise = page.waitForResponse((response) =>
    response.url().includes('/api/collection/top-5-total'),
  );

  await page.goto('/accounts-receivable/dashboard');

  await expect.soft(page).toHaveURL(/\/accounts-receivable\/dashboard$/);

  const summaryResponse = await summaryResponsePromise;
  expect.soft(summaryResponse.ok(), 'Verify summary service response succeeds').toBe(true);

  const summary = (await summaryResponse.json()) as SummaryResponse;
  const topCustomersResponse = await topCustomersResponsePromise;
  expect
    .soft(topCustomersResponse.ok(), 'Verify top customers service response succeeds')
    .toBe(true);

  const topCustomers = (await topCustomersResponse.json()) as TopCustomerDebtResponse[];
  const expectedTopCustomers = topCustomers
    .slice()
    .sort((left, right) => right.Total - left.Total)
    .slice(0, 5);

  const dashboard = new Dashboard(page);
  const displayedOverdueBalance = Number(
    (await dashboard.overdueBalanceValue.innerText()).replace(/[^0-9.-]/g, ''),
  );

  expect.soft(displayedOverdueBalance, "Verify Overdue Balance").toBe(summary.Amount);
  await expect.soft(dashboard.averageDaysLateValue, "Verify Average Days Late").toHaveText(
    String(summary.AverageDaysPastDue),
  );

  await expect
    .soft(dashboard.topCustomerDebtRows, 'Verify the number of top debt customers displayed')
    .toHaveCount(expectedTopCustomers.length);

  const displayedCustomerCount = await dashboard.topCustomerDebtRows.count();
  const customersToCompare = Math.min(displayedCustomerCount, expectedTopCustomers.length);
  for (let index = 0; index < customersToCompare; index++) {
    const displayedCustomer = dashboard.topCustomerDebtRows.nth(index);
    const expectedCustomer = expectedTopCustomers[index];

    await expect
      .soft(displayedCustomer.locator('td').nth(1), `Verify customer ${index + 1} name`)
      .toHaveText(expectedCustomer.Client);

    const displayedDebt = Number(
      (await displayedCustomer.locator('td').nth(2).innerText()).replace(/[^0-9.-]/g, ''),
    );
    expect
      .soft(displayedDebt, `Verify customer ${index + 1} debt`)
      .toBeCloseTo(expectedCustomer.Total, 2);
  }
});
