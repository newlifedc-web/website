import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';
import { localize, type Localized } from '../lib/translations';

export type LocalEvent = Localized<CollectionEntry<'events'>>;

/** Every event for one language, hidden ones included, earliest first. */
export async function getEvents(lang: Lang): Promise<LocalEvent[]> {
  return localize(await getCollection('events'), lang).sort(
    (a, b) => a.entry.data.date.getTime() - b.entry.data.date.getTime(),
  );
}

/** Events for the home page. People decide: an event stays until its file is hidden or deleted. */
export async function getListedEvents(lang: Lang): Promise<LocalEvent[]> {
  const events = await getEvents(lang);
  return events.filter(({ entry }) => !entry.data.hidden);
}
