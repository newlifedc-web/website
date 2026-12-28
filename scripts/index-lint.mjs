#!/usr/bin/env node
// Checks the repo wiki: every tracked or new file is listed in its folder's index.md,
// and every relative link in Markdown files resolves. Usage: node scripts/index-lint.mjs

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

// No index.md here: Astro would publish it as a page or an event, or GitHub reads the folder itself.
// Their files are described in the index of the folder above.
const NO_INDEX = [
  /^\.github/,
  /^public(\/|$)/,
  /^src\/pages(\/|$)/,
  /^src\/content\/./,
  /^src\/assets\/./,
  /^dev-docs\/mockup\/img\/./,
];

// Tracked files plus new ones that git does not ignore
const files = execFileSync('git', ['ls-files', '-z', '-co', '--exclude-standard'], {
  encoding: 'utf8',
})
  .split('\0')
  .filter((file) => file && existsSync(file));

const problems = [];
const children = new Map([['.', new Set()]]);
for (const file of files) {
  const parts = file.split('/');
  for (let depth = 0; depth < parts.length; depth += 1) {
    const dir = parts.slice(0, depth).join('/') || '.';
    if (!children.has(dir)) children.set(dir, new Set());
    const isDir = depth < parts.length - 1;
    children.get(dir).add(isDir ? `${parts[depth]}/` : parts[depth]);
  }
}

for (const [dir, names] of children) {
  if (NO_INDEX.some((pattern) => pattern.test(dir))) continue;
  const indexFile = path.posix.join(dir, 'index.md');
  if (!existsSync(indexFile)) {
    problems.push(`missing index.md in ${dir}`);
    continue;
  }
  const index = readFileSync(indexFile, 'utf8').replaceAll('\\_', '_');
  for (const name of names) {
    if (name !== 'index.md' && !index.includes(`[${name}`) && !index.includes(`](${name}`)) {
      problems.push(`not indexed: ${path.posix.join(dir, name)}`);
    }
  }
}

for (const file of files.filter((name) => name.endsWith('.md'))) {
  const text = readFileSync(file, 'utf8').replace(/```[\s\S]*?```|`[^`\n]*`/g, '');
  for (const [, href] of text.matchAll(/\]\(([^)#\s]+)[^)]*\)/g)) {
    if (/^(https?:|mailto:|tel:|lang:)/.test(href)) continue;
    if (!existsSync(path.join(path.dirname(file), href))) {
      problems.push(`broken link in ${file}: ${href}`);
    }
  }
}

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('index lint: indexes complete, links resolve');
