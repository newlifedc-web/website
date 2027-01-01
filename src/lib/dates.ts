import type { Lang } from '../i18n';
import { TIME_ZONE } from '../site';

/**
 * Event dates have no time zone: "2027-01-15" is that calendar day in Virginia.
 * They are parsed as UTC midnight and always formatted in UTC, so the day never shifts.
 */
const LOCALE: Record<Lang, string> = { en: 'en-US', ru: 'ru-RU', uk: 'uk-UA' };

function format(lang: Lang, options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  return new Intl.DateTimeFormat(LOCALE[lang], { ...options, timeZone: 'UTC' });
}

/** ICU puts thin spaces around range dashes and "г." or "р." after Russian and Ukrainian years; the design uses neither. */
function tidy(text: string): string {
  return text.replace(/\s*–\s*(?=\d)/g, '–').replace(/\s*[гр]\.$/, '');
}

/** "Friday, January 15, 2027", or "August 1–6, 2027" for several days. */
export function longDate(lang: Lang, start: Date, end?: Date): string {
  if (end) {
    return tidy(
      format(lang, { day: 'numeric', month: 'long', year: 'numeric' }).formatRange(start, end),
    );
  }
  return tidy(
    format(lang, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(start),
  );
}

/** "December 28, 2026": a date without the weekday. */
export function plainDate(lang: Lang, date: Date): string {
  return tidy(format(lang, { day: 'numeric', month: 'long', year: 'numeric' }).format(date));
}

/** The two lines of the date badge: day (or days) and short month of the first day. */
export function badge(lang: Lang, start: Date, end?: Date): { day: string; month: string } {
  const sameMonth = end?.getUTCMonth() === start.getUTCMonth();
  const day = String(start.getUTCDate());
  const month = format(lang, { day: 'numeric', month: 'short' })
    .formatToParts(start)
    .find((part) => part.type === 'month');
  return {
    day: end && sameMonth ? `${day}–${String(end.getUTCDate())}` : day,
    month: (month?.value ?? '').replace('.', '').slice(0, 3),
  };
}

/** "18:00" becomes "6:00 pm" in English and stays as it is in Russian. */
export function clock(lang: Lang, time: string): string {
  if (lang !== 'en') return time;
  const [hours = 0, minutes = 0] = time.split(':').map(Number);
  const suffix = hours < 12 ? 'am' : 'pm';
  return `${String(hours % 12 || 12)}:${String(minutes).padStart(2, '0')} ${suffix}`;
}

/** The next Sunday in Virginia as UTC midnight; on a Sunday, that same day. */
export function nextSunday(now: Date = new Date()): Date {
  const day = new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format(now);
  const date = new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + ((7 - date.getUTCDay()) % 7));
  return date;
}

/** Sortable start of an event, "2027-01-15T18:00"; an event without a time comes first on its day. */
export function startKey(date: Date, time = '00:00'): string {
  return `${date.toISOString().slice(0, 10)}T${time.padStart(5, '0')}`;
}

/** "пятница, 15 января" → "Пятница, 15 января", for a date that starts a line. */
export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
