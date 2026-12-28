import { isLang, type Lang } from '../i18n';

/** Joins the site's base path ("/website/" now, "/" at launch) with a path inside the site. */
export function withBase(path: string, base: string = import.meta.env.BASE_URL): string {
  return `${base.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;
}

/** Address of a page in one language: localPath('ru', 'events/camp-pearl/'). */
export function localPath(lang: Lang, path = '', base?: string): string {
  return withBase(`${lang}/${path}`, base);
}

/** The same page in another language: swaps the language folder of a full path. */
export function switchLang(pathname: string, lang: Lang, base?: string): string {
  const root = withBase('', base);
  const inside = pathname.startsWith(root) ? pathname.slice(root.length) : '';
  const [first = '', ...rest] = inside.split('/');
  return localPath(lang, isLang(first) ? rest.join('/') : '', base);
}
