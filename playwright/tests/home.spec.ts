import { expect, test } from '../utils/base-fixture';

test.describe('Home page', () => {
  test('should render correctly', async ({ page, getBySel }) => {
    await page.goto('/');

    const homeMessage = getBySel('hello');
    await expect(homeMessage).toBeVisible();
    await expect(homeMessage).toHaveText('Hello world!');
  });
});
