import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = [
  { path: '/', heading: 'Divya Flick' },
  { path: '/story', heading: 'My story' },
  { path: '/projects', heading: 'Select projects' },
  { path: '/contact', heading: 'Say hello' },
  { path: '/colophon', heading: 'How this site is built' },
] as const;

/**
 * Wait until every fade-in element on screen has finished appearing.
 * Checked mid-fade, half-transparent text reads as a contrast failure.
 */
async function fadesSettled(page: Page): Promise<void> {
  await page.waitForFunction(() =>
    Array.from(document.querySelectorAll<HTMLElement>('[data-fade]')).every((el) => {
      const rect = el.getBoundingClientRect();
      const onScreen = rect.top < window.innerHeight && rect.bottom > 0;
      return !onScreen || (el.dataset.shown === 'true' && getComputedStyle(el).opacity === '1');
    }),
  );
}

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
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(path);
      await fadesSettled(page);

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

test.describe('home page opening', () => {
  test('shows the skyline picture and the heading on the first screen', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('img', { name: /atlanta skyline/i })).toBeInViewport();
    await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
  });

  test('plays by itself and adds no extra scrolling', async ({ page }) => {
    await page.goto('/');
    const viewport = page.viewportSize();
    const intro = page.getByRole('region', { name: 'Introduction' });

    const height = await intro.evaluate((el) => el.getBoundingClientRect().height);
    expect(height).toBeLessThanOrEqual((viewport?.height ?? 0) + 1);
    await expect(intro).toHaveCSS('position', 'relative');

    // one screen of scrolling is enough to reach the content below it
    await page.evaluate(() => window.scrollBy(0, window.innerHeight));
    await expect(page.getByRole('link', { name: /read my story/i })).toBeInViewport();
  });

  test('is a still picture when motion is reduced', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.getByRole('img', { name: /atlanta skyline/i })).toBeInViewport();
    await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
  });
});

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
