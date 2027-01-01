import type { Lang } from '../i18n';
import { CHURCH } from '../site';

interface ChurchName {
  text: string;
  lang: Lang;
}

/** Both names of the church; the one closer to the page's language goes first. */
export function churchNames(lang: Lang): [ChurchName, ChurchName] {
  const english: ChurchName = { text: CHURCH.nameEn, lang: 'en' };
  const russian: ChurchName = { text: CHURCH.nameRu, lang: 'ru' };
  return lang === 'en' ? [english, russian] : [russian, english];
}
