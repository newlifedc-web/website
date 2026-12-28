import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';
import { localize, type Localized } from '../lib/translations';

export type LocalMinistry = Localized<CollectionEntry<'ministries'>>;

/** Ministries in the order of their cards on the home page. */
export async function getMinistries(lang: Lang): Promise<LocalMinistry[]> {
  return localize(await getCollection('ministries'), lang).sort(
    (a, b) => a.entry.data.order - b.entry.data.order,
  );
}
