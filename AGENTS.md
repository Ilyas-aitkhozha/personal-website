# AGENTS.md - instructions for AI coding agents

## Scope
Static personal website of Ilyas Aitkhozha in Kazakh, Russian and English, hosted on InfinityFree (Apache).
No backend, database, cookies, analytics, trackers or login. Do not add personal data beyond the content files
(no phone, address, grades, ID numbers or document scans).

## Folder map
| Path | Purpose |
|---|---|
| `src/App.tsx` | Routes only (`/`, `/:lang/*`, `*`) |
| `src/i18n.ts` | `Lang`, `languages`, `content`, `getLang`, `useSite`, `pathFor` |
| `src/hooks/usePageMeta.ts` | `<html lang>`, title, meta description per page |
| `src/lib/mailto.ts` | Contact e-mail, form validation, mailto URL builder |
| `src/components/` | Layout, Header, LanguageSwitcher, Footer, PageIntro, LanguageGuard, RedirectRoot |
| `src/pages/` | Home, Education, Experience, Beyond, Contact, NotFound |
| `src/content/{kk,ru,en}.ts` | All visible text, typed by `src/content/types.ts` (`SiteContent`) |
| `src/index.css` | Visual system and responsive styles |
| `public/.htaccess` | HTTPS redirect, known routes -> `index.html`, real 404, security headers |
| `public/photo.jpg` | Portrait |
| `tests/site.spec.ts` | Playwright + axe tests (run against `vite preview`) |
| `tests/apache.spec.ts` | Status-code / header tests, run only with `APACHE_URL` |
| `docs/` | Requirements, privacy review, design, test plan, user test, translation review |
| `diagrams/` | Mermaid sources (`*.mmd`) and rendered PNGs |
| `evidence/` | Raw outputs of checks, screenshots, AI exchange records |

## Commands
```
npm install
npm run dev          # local development
npm run typecheck
npm run lint
npm run build        # production build in dist/
npm run test:e2e     # Playwright suite (set CHROME_PATH if Playwright's browser is not installed)
APACHE_URL=https://localhost:8443 npm run test:e2e   # also run the Apache checks
```

## Conventions
- Every visible string goes into all three content files with the same key; never hard-code text in components.
- Keep the `kk` / `ru` / `en` route prefixes; switching language keeps the current page and adds a history entry.
- New pages need: a route in `App.tsx`, a regex entry in `public/.htaccess` (otherwise the server answers 404), content keys in all languages, and tests.
- External links: `target="_blank"` and `rel="noopener noreferrer"`. User input is only URL-encoded (`buildMailto`), never inserted as HTML.
- No inline scripts or styles (the Content-Security-Policy allows only `'self'`).
- Keep keyboard access, visible focus, contrast >= 4.5:1, `prefers-reduced-motion` support.
- Do not add dependencies without a clear reason; dev-only tools go into `devDependencies`.
- One change per commit with a meaningful message; run typecheck, lint and the tests before committing.

## Acceptance criteria (must stay green)
AC-01 Home shows name, photo, role and menu without scrolling at 1280x720.
AC-02 Menu links open the matching page.
AC-03 Language switch keeps the page; all visible text, title and `<html lang>` change.
AC-04 `/` opens the last chosen language, otherwise English.
AC-05 Education: KBTU, SITE, Information Systems, 3rd year, Gymnasium No. 5 Astana, 4 subjects.
AC-06 Experience: Kazakhtelecom with dates, project with role and GitHub link, course.
AC-07 External links open in a new tab with `noopener noreferrer`.
AC-08 Contact: Telegram, e-mail, GitHub links and privacy statement.
AC-09 Invalid form shows errors in the current language; nothing opens.
AC-10 Valid form opens the mail app with address, subject and message.
AC-11 375 px: no horizontal scroll, text >= 16 px, menu button works.
AC-12 Keyboard: every control reachable with visible focus in logical order.
AC-13 Correct page language; photo has alt text.
AC-14 Unknown path shows the 404 page (HTTP status 404 on Apache).
