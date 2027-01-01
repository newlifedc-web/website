# CLAUDE.md

Guidance for Claude Code and other coding agents working in this repository.

## Project

The new website of New Life Church (Церковь «Новая жизнь»), a Russian-speaking church in Sterling, Virginia: `newlifedc.org`. It replaces a slow, hard-to-edit WordPress + Divi site with a free, fast, secure static site. Visitors are church members, newcomers and their families, in English, Russian and Ukrainian. The church owns every account; the site must be easy to hand over to other volunteers.

Most changes will be made with AI assistance, so keep the code simple, consistent, typed and documented.

Team: pastor (approves content and design), church tech team of two (build the site, write and translate pages, review each other's changes), church members (send events, news and photos). Merge approver: either tech-team member who is not the author (from launch; see Git).

## Status

Building version 1 for launch by **Easter, 2027-03-28**. The target moved from the 2027-01-10 demo on 2026-12-18 so the team works without deadline pressure (scope: case study of 2026-10-31; schedule in `dev-docs/plans/2026-12-18-v1-scope.md`).
In scope now: theme and home page, EN, RU and UK (Ukrainian added by the owner on 2027-01-01), events, announcements, all old photo galleries, latest YouTube service, preview before publish, privacy-friendly analytics.
Out of scope: further languages, statistics dashboard, automatic Facebook posting, any CMS, database or user sign-in. Don't build features outside the agreed scope.

## Stack

| Area            | Choice                                                                            |
| --------------- | --------------------------------------------------------------------------------- |
| Language        | TypeScript 6.0.x, `strictest` (not 7.x yet: see Framework notes)                  |
| Framework       | Astro 7.x, static output (`output: 'static'`), no adapter                         |
| Content         | Markdown files in content collections (`src/content.config.ts`, `glob()` loader)  |
| UI              | Bootstrap 5.3 (npm) + Bootstrap Icons; design tokens in `src/styles/tokens.css`   |
| Languages       | Astro i18n routing: `/en/`, `/ru/` and `/uk/`                                     |
| Validation      | Zod 4 from `astro/zod`: collection schemas and `astro:env`                        |
| Video           | YouTube privacy-enhanced embed of the channel's uploads playlist; no API key      |
| Analytics       | Cloudflare Web Analytics (no cookies)                                             |
| Hosting / CI    | GitHub Pages, custom domain `newlifedc.org`, deployed by GitHub Actions from `main` |
| Package manager | npm with `package-lock.json`; Node 24 LTS pinned in `.nvmrc` and `engines`       |
| Lint / format   | ESLint + `eslint-plugin-astro` + `typescript-eslint` + `eslint-plugin-import-x` + `eslint-plugin-jsx-a11y-x`; Prettier + `prettier-plugin-astro`; `markdownlint-cli2` |
| Tests           | Vitest (unit); Playwright + `@axe-core/playwright` (e2e and accessibility)         |

No database, no PHP, no server code, no CMS. Record every architecture decision as a short ADR in `docs/adr/` (context, decision, consequences); the stack is `docs/adr/0001-stack.md`, hosting and workflow `docs/adr/0002-hosting-workflow-content.md`, Bootstrap theming `docs/adr/0003-bootstrap-theming.md`. Ask before adding any dependency beyond this table.

## Architecture

- **One repo, one static site.** No servers, functions or databases. Anything that would need one gets an ADR first.
- **No secrets in the site.** A static site ships everything to the browser. Deploy tokens live only in the host's and CI's settings. The Cloudflare analytics token and the YouTube embed are public by design.
- **Content is data:** every Markdown file belongs to a collection with a Zod schema. A page with bad frontmatter fails the build.
- **Three languages, same structure:** each content entry exists per language with the same slug (`src/content/<collection>/en/<slug>.md` `.../ru/<slug>.md`, `.../uk/<slug>.md`). If a translation is missing, the page shows the original with a notice ("Available only in Russian" / «Доступно только на английском»), via `src/lib/translations.ts` and one notice component. Ukrainian falls back to Russian, then English. Never machine-translate; the one exception is the Ukrainian text of 2027-01-01, an AI draft ordered by the owner: a fluent speaker must proofread it before launch.
- **Accessibility target:** WCAG 2.2 AA.
- **Pastor preview:** GitHub Pages publishes only `main`, so there is no preview link per branch. How the pastor sees changes before they go live: TBD (owner), see ADR 0002.
- **Design layer is protected:** tokens in `src/styles/tokens.css`, base components in `src/components/base/`. Feature work builds on them and doesn't change them; changes to them need the owner's OK.
- **Open questions are decided with the owner.** For choices like the pastor preview, gallery storage or caching, propose options and record the decision in an ADR; don't settle them unilaterally.

```
src/pages/[lang]/               one route for every language (thin: layout + content)
src/content/                   Texts by collection and language (Markdown, page texts in YAML)
src/content.config.ts          collection loaders and Zod schemas
src/layouts/                   page layouts (head, header, footer)
src/components/base/           protected base components (design layer)
src/components/                feature components (events list, video, gallery…)
src/i18n/                      UI strings per language and language helpers
src/styles/                    design tokens, Bootstrap theme (ADR 0003), base styles
src/lib/                       helpers: dates, addresses, translations
src/site.ts                    church facts and the DRAFT switch
public/                        files served as-is (favicon, robots.txt)
scripts/                       repo scripts (index lint, non-breaking spaces, post-build)
.github/workflows/site.yml     checks on every push, publishing from green main
tests/unit/, tests/e2e/        Vitest and Playwright tests
docs/adr/                      architecture decision records
dev-docs/plans/                implementation plans
index.md, log.md               repo wiki (plus an index.md in every folder)
```

## Engineering practices

### Types and validation

- `tsconfig.json` extends `astro/tsconfigs/strictest`. No `any`, `!` or `@ts-ignore` without a written reason next to it.
- Types flow from their source: collection schemas → `CollectionEntry<'events'>`, UI string files → key types. Don't hand-write duplicate types.
- Validate everything that crosses a boundary: frontmatter (collection schemas), data files, environment variables (`astro:env` schema in the config). Treat input as unknown until it is parsed.
- Environment variables are declared once with `astro:env` and read only through it; never `process.env` or ad-hoc `import.meta.env` in components.
- Client-side JavaScript is the exception: only Bootstrap's bundle and small `<script>` islands that need the browser. No UI framework without an ADR.

### Linting and formatting

- ESLint flat config with `typescript-eslint` strict-type-checked, `eslint-plugin-astro` recommended and its `jsx-a11y` rules, plus import order. Prettier formats; ESLint doesn't fight it.
- `markdownlint-cli2` checks content files, with rules relaxed only where Markdown authors need it (written down in its config).
- A fast pre-commit hook (`simple-git-hooks` + `lint-staged`) lints and formats staged files only, and skips ignored files.
- Warnings are errors in CI.

### Quality gates

- **One local command mirrors CI:** `npm run check` runs `astro check` (types and content schemas) → ESLint → Prettier check → markdownlint → Vitest → index lint → `astro build`. Run it before every push.
- CI runs the same gates on every push. Deploys happen only from a green CI run; a red build never deploys.
- `astro check` and ESLint cover code; to see a content mistake quickly, run `npx astro sync`.
- **Tests:** unit tests for helpers (dates, language switching, slugs). End-to-end tests for key flows (home, language switch, events, gallery) with axe checks on main pages, run in CI on every push.
- **Manual verification:** every UI change is checked in a real browser at desktop and phone width, in **every language**, and compared with `DESIGN.md` and the mockup, before it is called done. The plan says what was checked.
- **Dependencies:** a committed lockfile, Node pinned in `.nvmrc`, Dependabot PRs that are reviewed, not merged blindly.

### Application patterns

- Pages are thin: they load content with `getCollection()` / `getEntry()` at build time and hand it to components. Collection queries for a domain live in one module (`src/content/<domain>.ts` helpers), not in UI code.
- Events are added and removed by hand: the site never hides an event by its date. `hidden: true` takes it off the home page and keeps its page; deleting the files removes both.
- Dates: store ISO dates in frontmatter; format per language with `Intl.DateTimeFormat` in one helper. Times are America/New_York.
- Every UI string comes from `src/i18n/<lang>.ts`; no hard-coded English or Russian in components.
- Images go through `astro:assets` (`<Image>` / `<Picture>`): sized, compressed, with `alt` text in the page's language. No layout shift.
- Missing pages: one `404.astro` in every language (GitHub Pages serves a single 404 page). External links open with `rel="noopener"`.
- Accessibility and performance are part of "done": semantic HTML, `lang` on every page and on mixed-language fragments, keyboard navigation, visible focus, no layout shift.

### Repo hygiene

- `.editorconfig` and `.gitattributes` (`* text=auto eol=lf`), so every OS produces the same files.
- Conventional Commits (`feat:`, `fix:`, `docs:`, `content:`, `chore:` …). `content:` is for text, events and photos only.
- `.env.example` lists every variable with a comment; real values are never in git.

## Implementation plans (required)

Nothing gets implemented without a written plan first, **including in auto mode**.

1. **Before** changing code, config or docs, write a plan in `dev-docs/plans/YYYY-MM-DD-short-slug.md` from `dev-docs/plans/_template.md`. Frontmatter records `requested_by`, `created_by` (person, or agent + model), `created_at`, `status: planned`. Add it to `dev-docs/plans/index.md` and log it (`plan`).
2. Set `status: in-progress` and `implemented_by` when work starts.
3. **After** implementing, revisit the plan: compare it with what was actually done and fill in **Implementation notes** (what changed from the plan and why, files touched, what was verified, follow-ups). Set `status: done` and `completed_at`. The plan must end up describing the real implementation, whoever did it.
4. Abandoned plans keep their file with `status: abandoned` and a reason.

Trivial edits (a typo, a one-line fix) can skip the plan but are still logged.

## Repo wiki: `index.md` and `log.md`

This repo follows Karpathy's LLM Wiki pattern (https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f), applied to code: agents navigate from maintained catalogs instead of re-scanning the tree. `CLAUDE.md` is the schema; the indexes and the log are the wiki.

**Nested indexes.** Every tracked folder has an `index.md` describing what is on that level, except `src/pages/`, the folders inside `src/content/` and `src/assets/`, `public/` and `.github/`, where the file would be published or read as something else (described one level up). Start at the root `index.md` and drill down. Exclude tool and generated folders (`.git`, dependency folders, build output, caches).

```markdown
# <folder>/

One or two lines: what this folder is for.

## Folders

- [name/](name/index.md) — one-line summary

## Files

- [file.ext](file.ext) — one-line summary
```

- One line per entry: what it is and why someone would open it, not a restatement of the name.
- Group entries under extra headings when a folder grows. A folder of many similar files (images, migrations) can be summarised as a group.

**Log.** The root `log.md` is chronological and append-only (newest at the bottom):

```markdown
## [YYYY-MM-DD] add | Short title

By: <agent (model) for person> · Plan: dev-docs/plans/<file>.md

- What changed, one bullet per notable file or decision.
```

Types: `plan`, `implement`, `add`, `remove`, `change`, `docs`, `decision`, `lint`.

**When to update**, in the same commit as the change:

- adding, removing, renaming or moving a file or folder → update the `index.md` of every affected folder (create one for a new folder);
- changing what a file does → update its one-line summary;
- every change → append a `log.md` entry.

**Lint.** A script (`npm run index:lint`, part of the check command) verifies that every tracked file and folder appears in its folder's `index.md`, that no index lists missing files, and that the links resolve.

## Where things are now

| Path                | What                                                                     |
| ------------------- | ------------------------------------------------------------------------ |
| `index.md`          | Root of the repo wiki: start here and follow the nested `index.md` files |
| `log.md`            | Append-only change log                                                   |
| `dev-docs/plans/`   | Implementation plans (one per change), with a template                   |
| `docs/adr/`         | Architecture decision records: `0001` stack, `0002` hosting and workflow, `0003` Bootstrap theming |
| `src/`, `tests/`    | The Astro site (home page and events so far) and its tests               |
| `DESIGN.md`         | Design spec: tokens, components, accessibility. **Read before UI work.** |
| `dev-docs/mockup/`  | Home page mockup in design option C: EN, RU and an AI-draft UK page (not yet approved by the pastor) |

## Rules

- **Design:** UI follows `DESIGN.md` and the approved mockup. Use the tokens; don't invent colours, fonts or spacing.
- **Language and content:** English, Russian and Ukrainian, equal; the church name always appears in both forms: Церковь «Новая жизнь» and New Life Church. Keep text supplied by the pastor or members exactly as given; don't "fix" or machine-translate it. A missing translation is flagged to the team, not generated.
- **People and photos:** no photos of people without consent; children only with a parent's consent. No members' personal data (phones, home addresses, emails) in the repo: it is public. Only the church's public contacts. The public version of these rules is in `src/content/policies/`; when the site starts to collect something new (analytics, forms), update the privacy policy in the same commit.
- **Code:** follow the engineering practices above. Small, clearly named modules; comment the _why_. Add tests with behaviour changes, and run `npm run check` before calling work done.
- **Git until launch:** commit directly to `main`; run `npm run check` before every push. **From launch** (before the DNS switch): a branch per change → pull request → pastor approves the content → the other tech-team member approves the PR → merge to protected `main` = live. Keep `main` green.
- **Commit identity and accounts:** every account belongs to the church: GitHub (account `newlifedc-web` on `Media@newlifedc.org`, commits as `New Life Church DC <367176057+newlifedc-web@users.noreply.github.com>`), Cloudflare, hosting. Commits use the church account's `noreply` address, set only with `git config --local`; check with `git var GIT_AUTHOR_IDENT` before the first commit. Push over a dedicated SSH deploy key for this repository only, set with `git config --local core.sshCommand`. Never use or change a team member's personal git identity, global git config or `gh` login. No personal names or emails in commits or files. Commits made with an AI agent end with a `Co-Authored-By: Claude …` line naming the model; the author stays the church account.
- **Secrets:** never committed, printed or pasted into chats. They live in the host's and CI's settings and in a git-ignored `.env`.
- **Live site and DNS:** publishing to `newlifedc.org` needs the pastor's approval of the content. DNS changes need the owner's explicit OK each time and must keep every mail record (MX, SPF, DKIM, DMARC): church email runs on this domain. Don't change the domain's registrant contact.
- **Sign-ins and codes:** agents never type passwords or one-time codes. When a step needs a sign-in, a person does it in a window the agent opens, and the agent never stores that session.
- **Costs:** the site must stay free. Anything that costs money (paid plans, storage above free limits, a card on file) needs the owner's OK first.

## Framework notes

Checked 2026-12-13 against the Astro v6 and v7 upgrade guides and npm. Before using an Astro API you are unsure of, read the docs for the installed version at https://docs.astro.build (they track the latest major) — not your training data.

- **Astro 7 compiler is Rust and strict:** unclosed tags are errors, and invalid nesting (a `<div>` inside `<p>`) is no longer silently fixed. Write valid HTML.
- **`compressHTML` defaults to `'jsx'`:** whitespace between inline elements is removed (`<span>a</span> <em>b</em>` renders `ab`). Use `{" "}` where a space matters, e.g. between the Russian and English church names.
- **Markdown uses Sätteri by default,** not remark/rehype. Don't add remark/rehype plugins (they would need `@astrojs/markdown-remark` and an ADR). GFM and SmartyPants still apply.
- **Zod is v4 and comes from `astro/zod`.** `z` from `astro:content` and `astro:schema` are deprecated. Zod 4 changed some APIs (string formats, error customisation): check before copying older examples.
- **Collections:** only the Content Layer API exists. Config lives in `src/content.config.ts` with a `loader` (`glob()` / `file()` from `astro/loaders`). `Astro.glob()` is removed: use `getCollection()` or `import.meta.glob()`.
- **i18n:** `redirectToDefaultLocale` defaults to `false` and works only with `prefixDefaultLocale: true`.
- **`src/fetch.ts` is a reserved file name** (advanced routing). Don't create it.
- **Vite 8 minifies CSS with Lightning CSS** and may drop vendor prefixes. Set `vite.build.cssTarget` to the browsers we support (older phones included).
- **`import.meta.env` values are always inlined and never coerced** (`"true"` stays a string). Another reason to use `astro:env`.
- **TypeScript: stay on 6.0.x.** TypeScript 7 is out, but `@astrojs/check` (peer `^5 || ^6`) and `typescript-eslint` (peer `<6.1`) don't support it yet.
- **Node:** Astro needs Node ≥ 22.23.4; we pin Node 24.

## Commands

```bash
npm ci               # install with the lockfile
npm run dev          # local dev server → http://localhost:4321
npm run build        # production build into dist/
npm run preview      # serve the production build locally
npm run check        # all quality gates (run before every push)
npm test             # unit tests (Vitest)
npm run test:e2e     # end-to-end and accessibility tests on dist/ (run the build first)
npm run index:lint   # repo wiki check
```
