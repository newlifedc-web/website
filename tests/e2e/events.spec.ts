import { expect, test } from '@playwright/test';
import { russianOnlyEvent } from './site-content';

test('a Russian-only event shows the original with a notice on the English page', async ({
  page,
}) => {
  const slug = russianOnlyEvent();
  test.skip(!slug, 'every event is translated now');
  await page.goto(`en/events/${String(slug)}/`);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByText('Available only in Russian')).toBeVisible();
  await expect(page.locator('.prose')).toHaveAttribute('lang', 'ru');

  await page.goto(`ru/events/${String(slug)}/`);
  await expect(page.getByText('Доступно только на')).toHaveCount(0);
});

test('the language switch keeps the page', async ({ page }) => {
  await page.goto('ru/about/');
  await page.getByRole('link', { name: 'EN', exact: true }).click();
  await expect(page).toHaveURL(/\/en\/about\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('internal links work', async ({ page, request }) => {
  const seen = new Set<string>();
  for (const start of [
    'en/',
    'ru/',
    'uk/',
    'en/welcome/',
    'ru/welcome/',
    'uk/welcome/',
    'ru/articles/why-god/',
  ]) {
    await page.goto(start);
    const links = await page
      .locator('a[href^="/"]')
      .evaluateAll((all) =>
        all.map((link) => (link as HTMLAnchorElement).href.split('#')[0] ?? ''),
      );
    links.forEach((link) => seen.add(link));
  }
  expect(seen.size).toBeGreaterThan(20);
  for (const link of seen) expect((await request.get(link)).status(), link).toBe(200);
});

test('the phone menu opens and closes after a tap on a section', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'the menu is always open on wide screens');
  await page.goto('ru/');
  const toggler = page.getByRole('button', { name: 'Меню' });
  const contact = page.getByRole('navigation').getByRole('link', { name: 'Контакты' });
  await expect(contact).toBeHidden();
  await toggler.click();
  await expect(contact).toBeVisible();
  await expect(page.locator('#nav')).toHaveClass(/\bshow\b/);
  await contact.click();
  await expect(contact).toBeHidden();
});

test('the mockup still opens at its old address', async ({ request }) => {
  for (const path of ['', 'dev-docs/mockup/ru.html', 'dev-docs/mockup/style.css']) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
});

// The site is not rebuilt every week, so the page itself must move the service as time passes
for (const [now, sunday] of [
  ['2026-12-20T12:00:00-05:00', '2026-12-20'],
  ['2027-01-12T12:00:00-05:00', '2027-01-17'],
  ['2027-12-01T12:00:00-05:00', '2027-12-05'],
] as const) {
  test(`on ${now.slice(0, 10)} the service stands by date among the events`, async ({ page }) => {
    await page.clock.setFixedTime(new Date(now));
    for (const lang of ['en', 'ru', 'uk']) {
      await page.goto(`${lang}/`);
      const service = page.locator('[data-next-sunday]');
      await expect(service.locator('.d')).toHaveText(String(Number(sunday.slice(8))));
      const starts = await page
        .locator('.event-list .event-row')
        .evaluateAll(
          (rows, day) =>
            rows.map(({ dataset }) => dataset['starts'] ?? `${day}T${dataset['time'] ?? ''}`),
          sunday,
        );
      expect(starts).toContain(`${sunday}T11:00`);
      expect(starts).toEqual([...starts].sort());
    }
  });
}
