import { isLang, LANGS, type Lang } from '../i18n';

/** "ru/camp-pearl" → { lang: 'ru', slug: 'camp-pearl' } */
export function splitId(id: string): { lang: Lang; slug: string } {
  const [lang = '', ...rest] = id.split('/');
  if (!isLang(lang) || rest.length === 0) {
    throw new Error(`Content file "${id}" must be in a language folder, for example ru/${id}`);
  }
  return { lang, slug: rest.join('/') };
}

/** The entry in the wanted language, or the original in the first language that has it. */
export function pickTranslation<T extends { id: string }>(
  entries: readonly T[],
  slug: string,
  wanted: Lang,
  langs: readonly Lang[],
): { entry: T; textLang: Lang } | undefined {
  for (const lang of [wanted, ...langs]) {
    const entry = entries.find((candidate) => candidate.id === `${lang}/${slug}`);
    if (entry) return { entry, textLang: lang };
  }
  return undefined;
}

/** A text as one language sees it: its own version, or the original with a notice. */
export interface Localized<T> {
  slug: string;
  entry: T;
  /** Language of the text; differs from the page's language when there is no translation. */
  textLang: Lang;
}

/** Ukrainian-speaking members read Russian, so it comes before English for them. */
const fallbacks = (wanted: Lang): readonly Lang[] => (wanted === 'uk' ? ['ru', 'en'] : LANGS);

/** One item per slug, in the wanted language where it exists. */
export function localize<T extends { id: string }>(
  entries: readonly T[],
  wanted: Lang,
): Localized<T>[] {
  const slugs = [...new Set(entries.map((entry) => splitId(entry.id).slug))];
  return slugs.flatMap((slug) => {
    const found = pickTranslation(entries, slug, wanted, fallbacks(wanted));
    return found ? [{ slug, ...found }] : [];
  });
}
