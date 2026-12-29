import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';
import { localize, type Localized } from '../lib/translations';

export type LocalPolicy = Localized<CollectionEntry<'policies'>>;

/** Privacy and other rules, in footer order. */
export async function getPolicies(lang: Lang): Promise<LocalPolicy[]> {
  return localize(await getCollection('policies'), lang).sort(
    (a, b) => a.entry.data.order - b.entry.data.order,
  );
}
