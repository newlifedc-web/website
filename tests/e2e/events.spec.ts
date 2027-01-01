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
