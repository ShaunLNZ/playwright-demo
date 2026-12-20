import type { Locator, Page } from '@playwright/test';

export default class Dashboard {
  readonly overdueBalanceValue: Locator;
  readonly averageDaysLateValue: Locator;

  constructor(page: Page) {
    this.overdueBalanceValue = page
      .getByRole('article', { name: /^Overdue balance:/i })
      .locator('p')
      .nth(1);
    this.averageDaysLateValue = page
      .getByRole('article', { name: /^Average days late:/i })
      .locator('p')
      .nth(1);
  }
}
