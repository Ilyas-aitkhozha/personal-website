# T3. Software design and UML

Version: 1.0 (updated 1 December 2026 after refactoring E04 and review E07; v0.1 was written before Checkpoint #02)

## 1. Sitemap
Source: `diagrams/sitemap.mmd`

```
/            -> redirect to last chosen language (localStorage), default /en
/:lang       Home                    (lang = kk | ru | en)
/:lang/education                Education + completed subjects
/:lang/experience               Work experience, projects, certificates
/:lang/beyond                   Hobbies, extracurricular, future plans
/:lang/contact                  Contact links, form, privacy statement
any other path                  404 (three languages)
```
Every page is one click from every other page (header menu), so NFR-02 (max 2 clicks) holds.

## 2. Low-fidelity wireframes

Visual direction: minimal "editorial" portfolio - warm off-white background, near-black text, one accent colour, a large portrait, small uppercase labels, thin rules and a lot of white space. Inspired by minimal designer portfolios and the course references (karpathy.ai: restraint and chronology; lexfridman.com: simple navigation), not copied from any of them.

### Desktop (1280 px) - Home
```
+--------------------------------------------------------------------------+
| ILYAS AITKHOZHA        Home  Education  Experience  Beyond  Contact  KK|RU|EN |
|--------------------------------------------------------------------------|
|                                                                          |
|  INFORMATION SYSTEMS · KBTU                 +----------------------+     |
|                                             |                      |     |
|  Ilyas                                      |       PORTRAIT       |     |
|  Aitkhozha                                  |        PHOTO         |     |
|  (very large type)                          |                      |     |
|                                             |                      |     |
|  Third-year student. Future Data Scientist. +----------------------+     |
|  2-3 lines of introduction ...                                           |
|                                                                          |
|  [ Experience -> ]  [ Contact ]                                          |
|--------------------------------------------------------------------------|
|  NOW: KBTU, 3rd year   |  LAST ROLE: Kazakhtelecom  |  FOCUS: ML, SQL    |
|--------------------------------------------------------------------------|
| © 2026 Ilyas Aitkhozha · Privacy                         Almaty, KZ      |
+--------------------------------------------------------------------------+
```

### Desktop - inner page (Education / Experience)
```
+--------------------------------------------------------------------------+
| HEADER (same on every page, active item underlined)                      |
|--------------------------------------------------------------------------|
|  01 / EDUCATION                                                          |
|  Page heading                                                            |
|  ------------------------------------------------------------------      |
|  2024 - now  | Kazakh-British Technical University           | Almaty    |
|              | SITE · Information Systems · 3rd year                     |
|  ------------------------------------------------------------------      |
|  Before      | Gymnasium No. 5                               | Astana    |
|  ------------------------------------------------------------------      |
|  COMPLETED SUBJECTS                                                      |
|  +-------------------+ +-------------------+                             |
|  | Subject title     | | Subject title     |   (2-column card grid)      |
|  | 1-2 line desc.    | | 1-2 line desc.    |                             |
|  +-------------------+ +-------------------+                             |
|--------------------------------------------------------------------------|
| FOOTER                                                                   |
+--------------------------------------------------------------------------+
```

### Mobile (375 px) - Home and Contact
```
+---------------------------+      +---------------------------+
| ILYAS A.     KK RU EN  [≡]|      | ILYAS A.     KK RU EN  [≡]|
|---------------------------|      |---------------------------|
| +-----------------------+ |      | 05 / CONTACT              |
| |       PORTRAIT        | |      | Telegram  @Tsukiakar1   ->|
| +-----------------------+ |      | E-mail    write to me   ->|
| INFORMATION SYSTEMS·KBTU  |      | GitHub    Ilyas-aitkhozha>|
| Ilyas                     |      |---------------------------|
| Aitkhozha                 |      | Name     [_______________]|
| Intro text (16 px+)       |      | Message  [_______________]|
| [ Experience -> ]         |      |          [_______________]|
| [ Contact ]               |      | ! error text in language  |
|---------------------------|      | [        Send          ]  |
| NOW / LAST ROLE / FOCUS   |      |---------------------------|
| (stacked)                 |      | Privacy: no cookies ...   |
| FOOTER                    |      | FOOTER                    |
+---------------------------+      +---------------------------+
 [≡] opens a full-width menu with the 5 page links; Esc / link click closes it.
```

## 3. UML

- **Sequence diagram** (language switching and remembering the language): `diagrams/sequence_language_switch.mmd`
- **Component diagram** (application structure and hosting): `diagrams/component_diagram.mmd`
- Sitemap: `diagrams/sitemap.mmd`

All three are editable Mermaid sources; rendered PNGs go into the report.

## 4. Architecture

- **Type:** single-page application built into static files (React 18 + TypeScript + Vite + Tailwind CSS). The `dist/` folder is uploaded to InfinityFree `htdocs/`. No server code, no database.
- **Page / component structure (as built):** `App.tsx` holds only the routes. `components/Layout` (skip link, `Header`, `<main>`, `Footer`, scroll to `#hash`) wraps the pages; `components/LanguageGuard` lets only `kk`, `ru`, `en` through and shows `pages/NotFound` otherwise; `components/RedirectRoot` sends `/` to the last language. Pages: `Home`, `Education`, `Experience`, `Beyond`, `Contact`, `NotFound`; shared: `PageIntro`, `LanguageSwitcher`, `hooks/usePageMeta`, `lib/mailto` (validation and mailto URL), `i18n.ts`. The planned `Card`/`Tag`/`ContactForm` components were not split out because each is used on one page only.
- **Navigation:** react-router routes `/:lang`, `/:lang/education`, `/:lang/experience`, `/:lang/beyond`, `/:lang/contact`, `*` -> NotFound. An invalid `lang` also shows NotFound. Header menu marks the active page with `aria-current="page"`.
- **Language switching:** the language is part of the URL. `LanguageSwitcher` replaces the first path segment and keeps the rest (`/en/education` -> `/kk/education`). `usePageMeta` sets `<html lang>`, `document.title` and the meta description for each page and language.
- **Content storage:** all texts live in `src/content/kk.ts`, `ru.ts`, `en.ts`. Each file exports an object of the TypeScript type `SiteContent`; the compiler fails the build if any key is missing in one language, which protects the "complete translation" requirement. Components contain no hard-coded visible text.
- **State:** only the chosen language is stored in `localStorage` (wrapped in try/catch; the site still works if storage is blocked). No cookies.
- **Hosting:** `.htaccess` forces HTTPS, rewrites the known routes to `index.html` (200) so deep links like `/ru/contact` work after reload, answers any other missing path with HTTP 404 whose body is `index.html` (React shows the 404 page), and sets security headers including a `'self'`-only Content-Security-Policy (changes after review E07).

## 5. Design decisions and trade-offs

| ID | Decision | Alternatives | Why | Trade-off accepted |
|---|---|---|---|---|
| DD-01 | React SPA built to static files, texts in typed per-language files | 15 hand-written HTML files (5 pages x 3 languages); PHP includes | One layout for all languages; TypeScript checks that every language has every key; Bolt generates React well | Needs JavaScript (a `<noscript>` message is shown); title/meta are set at runtime, so search-engine previews are weaker than with static HTML; needs an `.htaccess` rewrite |
| DD-02 | Language in the URL path (`/kk/...`) plus localStorage only for the default | Toggle stored only in localStorage; browser-language auto-detection | Links can be shared in a specific language; Back button works; the page language is always clear | Slightly longer URLs; the root `/` needs a redirect |
| DD-03 | Contact form validates in the browser and opens `mailto:` | PHP `mail()` on InfinityFree; third-party form service (Formspree etc.) | Nothing is stored or sent by the site, no third party gets visitor data, works on the free plan | Visitor needs a configured mail app; fallback: Telegram link and visible "write to me" e-mail link |
| DD-04 | No authentication | Login area for private photos | No private content is published, so a login would add attack surface without value (cosmetic login earns no credit) | No restricted area |

## 6. Reused components and licenses

| Component | Use | License |
|---|---|---|
| React, react-dom | UI library | MIT |
| react-router-dom | Routing | MIT |
| Vite | Build tool | MIT |
| Tailwind CSS | Styling | MIT |
| lucide-react | Icons | ISC |
| @fontsource-variable/inter | Self-hosted font with Cyrillic and Kazakh letters (no Google Fonts request) | SIL OFL 1.1 |
| Own photo and texts | Content | © Ilyas Aitkhozha |
