import { getEntry, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';

/** Texts of the home page; also the Sunday times and the values used on the About page. */
export async function getHome(lang: Lang): Promise<CollectionEntry<'home'>['data']> {
  const entry = await getEntry('home', lang);
  if (!entry) throw new Error(`Missing src/content/home/${lang}.yml`);
  return entry.data;
}

/** Texts of the "I'm new here" page. */
export async function getWelcome(lang: Lang): Promise<CollectionEntry<'welcome'>['data']> {
  const entry = await getEntry('welcome', lang);
  if (!entry) throw new Error(`Missing src/content/welcome/${lang}.yml`);
  return entry.data;
}
