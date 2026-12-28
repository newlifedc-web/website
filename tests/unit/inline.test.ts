import { expect, test } from 'vitest';
import { parseInline } from '../../src/lib/inline';

test('splits a text into words and links', () => {
  expect(parseInline('See [events](/#events) or [us](https://t.me/x).', 'en', '/website')).toEqual([
    { kind: 'text', text: 'See ' },
    { kind: 'link', text: 'events', href: '/website/en/#events', external: false },
    { kind: 'text', text: ' or ' },
    { kind: 'link', text: 'us', href: 'https://t.me/x', external: true },
    { kind: 'text', text: '.' },
  ]);
});

test('marks words in the other language', () => {
  expect(parseInline('[Drive](lang:en)', 'ru')).toEqual([
    { kind: 'lang', text: 'Drive', lang: 'en' },
  ]);
});

test('refuses other link types', () => {
  expect(() => parseInline('[x](javascript:1)', 'en')).toThrow('Unknown link');
});
