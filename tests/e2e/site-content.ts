import { existsSync, readdirSync, readFileSync } from 'node:fs';

/**
 * What the content folders hold right now. Editors add and delete files by hand, so the tests
 * read the folders instead of naming single events.
 */
const ROOT = 'src/content';
const LANGS = ['en', 'ru', 'uk'] as const;
type Lang = (typeof LANGS)[number];

/** Page names of a collection in any language, e.g. "camp-pearl". */
export function slugs(collection: string): string[] {
  const names = LANGS.flatMap((lang) => readdirSync(`${ROOT}/${collection}/${lang}`));
  return [...new Set(names)]
    .filter((name) => name.endsWith('.md'))
    .map((name) => name.slice(0, -3));
}

function read(path: string): string {
  return existsSync(path) ? readFileSync(path, 'utf8') : '';
}

const eventText = (lang: Lang, slug: string) => read(`${ROOT}/events/${lang}/${slug}.md`);

/** An event whose text exists only in Russian, if there is one now. */
export function russianOnlyEvent(): string | undefined {
  return slugs('events').find((slug) => {
    const english = eventText('en', slug);
    return !english || /^bodyLang: ru$/m.test(english);
  });
}

/** An event with a photo gallery and the number of its photos, if there is one now. */
export function eventWithGallery(): { slug: string; photos: number } | undefined {
  for (const slug of slugs('events')) {
    const gallery = /^gallery: (\S+)$/m.exec(eventText('ru', slug))?.[1];
    if (!gallery) continue;
    const photos = read(`${ROOT}/galleries/${gallery}.yml`).match(/^ {2}- image:/gm)?.length ?? 0;
    return { slug, photos };
  }
  return undefined;
}
