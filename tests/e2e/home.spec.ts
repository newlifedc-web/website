import { expect, test } from '@playwright/test';
import { eventWithGallery } from './site-content';

test('the service row shows the date of the next Sunday', async ({ page }) => {
  // Saturday evening in Virginia, already Sunday in UTC
  await page.clock.setFixedTime(new Date('2027-01-03T02:00:00Z'));
  await page.goto('ru/');
  await expect(page.locator('[data-next-sunday] .event-date')).toHaveText(/3\s*янв/);
});

test('the articles go round in a loop and open', async ({ page }) => {
  await page.goto('ru/#faith');
  const active = page.locator('.carousel-item.active h3');
  await expect(active).toHaveText('Почему Бог?');
  await page.getByRole('button', { name: 'Назад' }).click();
  await expect(active).toHaveText('Почему Иисус?');
  await page.getByRole('button', { name: 'Вперёд' }).click();
  await expect(active).toHaveText('Почему Бог?');
  await page.getByRole('link', { name: 'Подробнее: Почему Бог?' }).click();
  await expect(page).toHaveURL(/\/ru\/articles\/why-god\/$/);
});

test('gallery photos open large, move with the keys and close', async ({ page }) => {
  const event = eventWithGallery();
  test.skip(!event, 'no event has a gallery now');
  const { slug, photos } = event ?? { slug: '', photos: 0 };
  await page.goto(`ru/events/${slug}/`);
  await expect(page.locator('[data-photo]')).toHaveCount(photos);
  await page.locator('[data-photo]').first().click();
  const caption = page.locator('#photo-caption');
  await expect(caption).toContainText(`(1/${String(photos)})`);
  // Focus moves in when the opening animation is over
  await expect(page.locator('#photo-modal')).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(caption).toContainText(`(${String(photos)}/${String(photos)})`);
  await page.keyboard.press('Escape');
  await expect(page.locator('#photo-modal')).toBeHidden();
  await expect(page.locator('[data-photo]').last()).toBeFocused();
});
