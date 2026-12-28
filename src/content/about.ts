import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';
import { localize, type Localized } from '../lib/translations';

export type AboutSection = Localized<CollectionEntry<'about'>>;

/** Sections of the About page, in page order. */
export async function getAboutSections(lang: Lang): Promise<AboutSection[]> {
  return localize(await getCollection('about'), lang).sort(
    (a, b) => a.entry.data.order - b.entry.data.order,
  );
}
