import { en, type UiStrings } from './en';
import { ru } from './ru';
import { uk } from './uk';

/** To add a language: one entry here, one strings file, one folder per collection, one locale in astro.config.mjs. */
export const LANGS = ['en', 'ru', 'uk'] as const;
export type Lang = (typeof LANGS)[number];

const STRINGS: Record<Lang, UiStrings> = { en, ru, uk };

/** Labels of the language switch, each in its own language. */
export const LANG_LABELS: Record<Lang, string> = { en: 'EN', ru: 'РУ', uk: 'УК' };

export function ui(lang: Lang): UiStrings {
  return STRINGS[lang];
}

export function isLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value);
}
