import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = [
  { path: '/', heading: 'Divya Flick' },
  { path: '/story', heading: 'My story' },
  { path: '/projects', heading: 'Select projects' },
  { path: '/contact', heading: 'Say hello' },
  { path: '/colophon', heading: 'How this site is built' },
] as const;

for (const { path, heading } of PAGES) {
  test.describe(`page ${path}`, () => {
    test('renders its heading and the shared landmarks', async ({ page }) => {
      await page.goto(path);

      await expect(page).toHaveTitle(/Divya Flick/);
      await expect(page.getByRole('heading', { level: 1 })).toContainText(heading);
      await expect(page.getByRole('main')).toBeVisible();
      await expect(page.getByRole('contentinfo')).toBeVisible();
      await expect(page.getByRole('banner')).toBeVisible();
      await expect(page.getByRole('navigation', { name: /primary/i })).toBeVisible();
    });

    test('has no detectable axe accessibility violations', async ({ page }) => {
      await page.goto(path);

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();

      expect(results.violations).toEqual([]);
    });

    test('does not scroll sideways', async ({ page }) => {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  });
}

test.describe('navigation', () => {
  test('the primary nav reaches every page and marks the current one', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: /primary/i });

    for (const [label, path] of [
      ['Story', '/story'],
      ['Projects', '/projects'],
      ['Contact', '/contact'],
    ] as const) {
      await nav.getByRole('link', { name: label }).click();
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect(nav.getByRole('link', { name: label })).toHaveAttribute('aria-current', 'page');
    }
  });

  test('a select project on the home page lands on its entry', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Copilot app shell' }).click();
    await expect(page).toHaveURL(/\/projects#copilot-shell$/);
    await expect(page.locator('#copilot-shell')).toBeInViewport();
  });

  test('skip link is keyboard-reachable from the top of the page', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Touch devices have no Tab key to move focus with.');
    await page.goto('/');
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: /skip to content/i });
    await expect(skip).toBeFocused();
  });
});
