import { describe, expect, it } from 'vitest';
import { localPath, switchLang, withBase } from '../../src/lib/paths';

describe.each([
  ['/website', '/website'],
  ['/website/', '/website'],
  ['/', ''],
])('with base %s', (base, root) => {
  it('builds addresses', () => {
    expect(withBase('logo.svg', base)).toBe(`${root}/logo.svg`);
    expect(localPath('ru', 'events/camp-pearl/', base)).toBe(`${root}/ru/events/camp-pearl/`);
  });

  it('switches the language and keeps the page', () => {
    expect(switchLang(`${root}/ru/events/camp-pearl/`, 'en', base)).toBe(
      `${root}/en/events/camp-pearl/`,
    );
    expect(switchLang(`${root}/en/`, 'ru', base)).toBe(`${root}/ru/`);
  });

  it('goes to the home page from a page outside the language folders', () => {
    expect(switchLang(`${root}/404/`, 'ru', base)).toBe(`${root}/ru/`);
  });
});
