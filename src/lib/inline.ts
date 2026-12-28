import { isLang, type Lang } from '../i18n';
import { localPath } from './paths';

export type InlinePart =
  | { kind: 'text'; text: string }
  | { kind: 'link'; text: string; href: string; external: boolean }
  | { kind: 'lang'; text: string; lang: Lang };

/**
 * Short texts in YAML files may hold links: [text](https://…) to another site, [text](/events/…/)
 * to a page of ours in the same language, and [text](lang:en) for words in the other language.
 */
export function parseInline(source: string, lang: Lang, base?: string): InlinePart[] {
  const parts: InlinePart[] = [];
  let end = 0;
  for (const match of source.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)) {
    const [whole, text = '', target = ''] = match;
    if (match.index > end) parts.push({ kind: 'text', text: source.slice(end, match.index) });
    end = match.index + whole.length;
    const other = target.startsWith('lang:') ? target.slice(5) : '';
    if (isLang(other)) parts.push({ kind: 'lang', text, lang: other });
    else if (target.startsWith('/')) {
      parts.push({
        kind: 'link',
        text,
        href: localPath(lang, target.slice(1), base),
        external: false,
      });
    } else if (target.startsWith('https://')) {
      parts.push({ kind: 'link', text, href: target, external: true });
    } else throw new Error(`Unknown link "${target}" in "${source}"`);
  }
  if (end < source.length) parts.push({ kind: 'text', text: source.slice(end) });
  return parts;
}
