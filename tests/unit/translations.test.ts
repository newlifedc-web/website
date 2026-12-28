import { describe, expect, it } from 'vitest';
import { LANGS } from '../../src/i18n';
import { pickTranslation, splitId } from '../../src/lib/translations';

const entries = [{ id: 'ru/meeting' }, { id: 'ru/camp' }, { id: 'en/camp' }];

describe('pickTranslation', () => {
  it('prefers the wanted language', () => {
    expect(pickTranslation(entries, 'camp', 'en', LANGS)?.textLang).toBe('en');
    expect(pickTranslation(entries, 'camp', 'ru', LANGS)?.textLang).toBe('ru');
  });

  it('falls back to the original', () => {
    expect(pickTranslation(entries, 'meeting', 'en', LANGS)).toEqual({
      entry: { id: 'ru/meeting' },
      textLang: 'ru',
    });
  });

  it('finds nothing for an unknown event', () => {
    expect(pickTranslation(entries, 'other', 'en', LANGS)).toBeUndefined();
  });
});

describe('splitId', () => {
  it('splits the language folder from the name', () => {
    expect(splitId('ru/camp')).toEqual({ lang: 'ru', slug: 'camp' });
  });

  it('rejects a file outside a language folder', () => {
    expect(() => splitId('camp')).toThrow('language folder');
  });
});
