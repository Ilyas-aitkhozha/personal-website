# E04 - Refactoring: split App.tsx into modules (Claude)

- Purpose: refactoring (maintainability, NFR-07)
- Tool: Claude (claude.ai, model Claude Opus 5.5), used because the Bolt.new free daily token limit was reached after E06
- Date: 29 November 2026, 16:44 (Asia/Qyzylorda)
- Context given: the repository (all files), requirements and design docs from earlier in the same session
- Result: refactoring commit (see `git log`, message starts with "Refactor App.tsx")

## Exact prompt
```
Refactor src/App.tsx of my personal website without changing behaviour or appearance.
Split it into: src/i18n.ts (Lang, languages, getLang, content map, useSite, pathFor), src/hooks/usePageMeta.ts, src/components/ (Layout, Header, LanguageSwitcher, Footer, PageIntro, LanguageGuard, RedirectRoot), src/pages/ (Home, Education, Experience, Beyond, Contact, NotFound). Format the code normally, one JSX element per line, no 400-character lines.
Keep all routes, class names, texts and accessibility attributes exactly the same. Do not add dependencies.
Prove nothing changed: typecheck, lint, build, and compare the rendered HTML of all 18 pages before and after.
```

## Response (summary of what the assistant did and reported)
1. Captured the rendered HTML of the old version (commit `909ce7d`) with a headless Chrome script (`scripts/snapshot_pages.py`): 18 pages + 3 unknown paths, at 1280 px and 375 px, plus three interaction states (contact form submitted empty, mobile menu open, language switch from `/en/education`) - 41 snapshots.
2. Split the 39-line `App.tsx` (longest line 2,266 characters) into 16 files: `i18n.ts`, `hooks/usePageMeta.ts`, 7 components, 6 pages and a 32-line `App.tsx` with only the routes. Longest code line is now 110 characters.
3. Small readability changes that do not change output: `LanguageSwitcher` became its own component and closes the mobile menu through an `onChange` callback; `Footer` splits the footer text once; `Contact` uses named constants `EMAIL` and `MIN_MESSAGE_LENGTH`; short comments on `LanguageGuard` (AC-14) and `RedirectRoot` (AC-04).
4. Ran typecheck, lint and build (all pass) and compared new snapshots with the old ones: **41 / 41 identical** (asset hashes normalised). Raw output: `evidence/refactor_E04/checks.txt`.
5. Reported what was deliberately not changed: existing accessibility problems (nav labelled "Home", language buttons without `lang`, three `<h1>` on the 404 page, `replace: true` on language switch) are kept as they are because the prompt required identical behaviour; they are fixed in a separate commit. Content files (`src/content/*.ts`) still have long lines - they are data, outside the scope of this prompt.

## Evaluation by the author
| Check | Result |
|---|---|
| Behaviour and appearance unchanged | Verified by snapshot comparison 41/41 |
| No new dependencies | `package.json` unchanged |
| Structure matches the prompt | Yes, file list in `checks.txt` |
| Risk | Snapshot test covers rendered HTML and three interactions, not every click path; the Playwright test suite (E05) will cover more |
