import type { Page } from '@playwright/test';
import { test as base } from 'playwright-test-coverage';

export const test = base.extend<{
  getBySel: (selector: string) => ReturnType<Page['locator']>;
  signIn: () => Promise<void>;
  validateUsername: (
    inputSelector: string,
    errorSelector: string,
  ) => Promise<void>;
  validatePassword: (
    inputSelector: string,
    errorSelector: string,
  ) => Promise<void>;
  validateCode: (inputSelector: string, errorSelector: string) => Promise<void>;
}>({
  getBySel: async ({ page }, use) => {
    const getBySel = (selector: string) =>
      page.locator(`[data-test=${selector}]`);
    // eslint-disable-next-line react-hooks/rules-of-hooks
    await use(getBySel);
  },
});

export { expect } from 'playwright-test-coverage';
