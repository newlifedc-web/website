#!/usr/bin/env node
// Bind short words, church name and selected phrases with &nbsp; so they do not
// hang at line ends. Used on the static mockup now and reusable in the Astro build.
// Usage: node scripts/nbsp.mjs [--check] [file.html ...]

import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const MOCKUP = 'dev-docs/mockup';
const DEFAULT_FILES = readdirSync(MOCKUP)
  .filter((name) => name.endsWith('.html'))
  .map((name) => `${MOCKUP}/${name}`);

// One- and two-letter prepositions/conjunctions per language (see 2026-12-19-mockup-polish.md).
const SHORT_WORDS = {
  ru: /(?<![\p{L}\p{N}_'’-])(в|и|с|к|о|у|а|на|по|за|из|от|до) (?=\S)/giu,
  uk: /(?<![\p{L}\p{N}_'’-])(в|у|і|й|з|та|на|до|від) (?=\S)/giu,
};

// Splits HTML into markup/ignored blocks (odd indices) and visible text nodes (even indices).
const HTML_TOKEN_RE =
  /(<!--[\s\S]*?-->|<head\b[\s\S]*?<\/head>|<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<[^>]+>)/gi;

/**
 * Apply non-breaking space rules to a single visible text node.
 * Idempotent: running it more than once produces the same output.
 */
export function bindText(text, lang) {
  let out = text
    .replaceAll('«Новая жизнь»', '«Новая&nbsp;жизнь»')
    .replace(/(?<=\S) · /g, '&nbsp;· ');

  if (lang === 'ru') {
    out = out
      .replace(SHORT_WORDS.ru, '$1&nbsp;')
      .replaceAll('Стерлинг, Вирджиния', 'Стерлинг,&nbsp;Вирджиния')
      .replace(/(?<=\S) —/g, '&nbsp;—')
      .replace(/(\d+–\d+) (лет)(?![\p{L}])/gu, '$1&nbsp;$2');
  } else if (lang === 'uk') {
    out = out
      .replace(SHORT_WORDS.uk, '$1&nbsp;')
      .replaceAll('Стерлінг, Вірджинія', 'Стерлінг,&nbsp;Вірджинія')
      .replace(/(?<=\S) —/g, '&nbsp;—')
      .replace(/(\d+–\d+) (років)(?![\p{L}])/gu, '$1&nbsp;$2');
  } else if (lang === 'en') {
    out = out
      .replace(/\b(\d{1,2}:\d{2}) (am|pm)\b/g, '$1&nbsp;$2')
      .replace(/\b(main|fellowship) (hall)\b/g, '$1&nbsp;$2')
      .replace(/\b(ages) (\d+–\d+)\b/g, '$1&nbsp;$2');
  }

  return out;
}

/**
 * Apply non-breaking space rules to visible text nodes inside an HTML document.
 * Leaves <head>, <script>, <style>, comments and tag attributes untouched.
 */
export function bindHtml(html, lang) {
  const detectedLang = lang ?? html.match(/<html\b[^>]*\blang="([a-z-]+)"/i)?.[1]?.toLowerCase();
  if (!detectedLang) {
    throw new Error('Could not detect document language from <html lang="...">');
  }

  const parts = html.split(HTML_TOKEN_RE);
  for (let i = 0; i < parts.length; i += 2) {
    if (parts[i]) {
      parts[i] = bindText(parts[i], detectedLang);
    }
  }
  return parts.join('');
}

function main(argv) {
  const checkOnly = argv.includes('--check');
  const files = argv.filter((arg) => arg !== '--check');
  const targets = files.length > 0 ? files : DEFAULT_FILES;

  let changedCount = 0;
  for (const file of targets) {
    const before = readFileSync(file, 'utf8');
    const after = bindHtml(before);
    if (after !== before) {
      changedCount += 1;
      if (checkOnly) {
        console.error(`Needs &nbsp; pass: ${file}`);
      } else {
        writeFileSync(file, after, 'utf8');
        console.log(`Updated: ${file}`);
      }
    } else {
      console.log(`Unchanged: ${file}`);
    }
  }

  if (checkOnly && changedCount > 0) {
    process.exitCode = 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2));
}
