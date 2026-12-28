import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';
import { localize, type Localized } from '../lib/translations';

export type LocalArticle = Localized<CollectionEntry<'articles'>>;

/** Articles about Christianity in the order of the carousel. */
export async function getArticles(lang: Lang): Promise<LocalArticle[]> {
  return localize(await getCollection('articles'), lang).sort(
    (a, b) => a.entry.data.order - b.entry.data.order,
  );
}
