#!/usr/bin/env node
// Runs after `astro build`: binds short words with &nbsp; on the new pages, then adds the mockup
// and its start page to the result, so the team's links keep working until launch.

import { cpSync, globSync, readFileSync, writeFileSync } from 'node:fs';
import { bindHtml } from './nbsp.mjs';

const pages = globSync('dist/**/*.html');
for (const page of pages) {
  writeFileSync(page, bindHtml(readFileSync(page, 'utf8')), 'utf8');
}
console.log(`postbuild: non-breaking spaces on ${pages.length} pages`);

cpSync('index.html', 'dist/index.html');
cpSync('dev-docs/mockup', 'dist/dev-docs/mockup', {
  recursive: true,
  filter: (source) => !source.endsWith('.md'),
});
console.log('postbuild: mockup copied');
