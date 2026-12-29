import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const PATHS = [
  '',
  'about/',
  'welcome/',
  ...['fortress', 'sunday-school', 'family-gatherings', 'musicals', 'helping-hands'].map(
    (slug) => `ministries/${slug}/`,
  ),
  ...['why-god', 'why-bible', 'why-jesus'].map((slug) => `articles/${slug}/`),
  ...['privacy', 'children'].map((slug) => `policies/${slug}/`),
  ...['new-year', 'mens-meeting', 'youth-congress', 'camp-pearl'].map((slug) => `events/${slug}/`),
];
const PAGES = [
  ...['en', 'ru'].flatMap((lang) => PATHS.map((path) => `${lang}/${path}`)),
  '404.html',
];

for (const path of PAGES) {
  test(`${path} is accessible, fits the screen and has no default blue`, async ({ page }) => {
    // YouTube's player is not ours to test
    await page.route('https://www.youtube-nocookie.com/**', (route) =>
      route.fulfill({
        contentType: 'text/html',
        body: '<html lang="en"><title>Video</title></html>',
      }),
    );
    const problems: string[] = [];
    page.on('pageerror', (error) => problems.push(error.message));
    page.on('response', (response) => {
      if (response.status() >= 400) problems.push(`${String(response.status())} ${response.url()}`);
    });
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);

    const axe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(axe.violations).toEqual([]);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);

    // ADR 0003: Bootstrap's own blue (and its focus shadow) must not leak in
    const blue = await page.evaluate(() => {
      const banned = ['13, 110, 253', '49, 132, 253'];
      const props = [
        'color',
        'background-color',
        'border-top-color',
        'outline-color',
        'box-shadow',
      ];
      return [...document.querySelectorAll('body *')].flatMap((element) => {
        const style = getComputedStyle(element);
        const values = [...props, '--bs-btn-focus-shadow-rgb'].map((p) =>
          style.getPropertyValue(p),
        );
        return values.some((value) => banned.some((rgb) => value.includes(rgb)))
          ? [element.outerHTML.slice(0, 120)]
          : [];
      });
    });
    expect(blue).toEqual([]);
    expect(problems).toEqual([]);
  });
}
