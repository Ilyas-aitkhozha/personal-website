# Ilyas Aitkhozha — personal website

A multilingual personal website for Ilyas Aitkhozha, built as a static React site. It presents education, experience, projects, activities, future plans, and contact details in Kazakh, Russian, and English.

## Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router
- lucide-react icons
- Inter Variable, self-hosted through `@fontsource-variable/inter`

Live site: https://24b031612.freedev.app

## Commands

```text
npm install
npm run dev          # http://localhost:5173
npm run typecheck
npm run lint
npm run build        # production files in dist/
npm run test:e2e     # 29 Playwright + axe tests (27 on vite preview, 2 on Apache)
```

`npm run test:e2e` uses Playwright's Chromium; if it is not installed, run `npx playwright install chromium` or set `CHROME_PATH` to a local Chrome. The two Apache tests (real HTTP status codes and security headers) run only when `APACHE_URL` points to `dist/` served by Apache with `public/.htaccess`.

## Structure

See `AGENTS.md` for the folder map, conventions and acceptance criteria, and `docs/` for requirements, design, test plan and reviews. UML sources are in `diagrams/*.mmd` (rendered in `diagrams/png/`).

## Content

All visible copy lives in `src/content/kk.ts`, `src/content/ru.ts`, and `src/content/en.ts`. Shared content types are defined in `src/content/types.ts`; the build fails if a key is missing in one language.

## Deploy to InfinityFree

Live site: https://24b031612.freedev.app

1. `npm run build`
2. InfinityFree client area -> Hosting Accounts -> Manage -> File Manager -> `htdocs/`.
3. Remove old files, upload a zip of the *contents* of `dist/` and extract it directly into `htdocs/` (or upload the files themselves; make sure the hidden `.htaccess` is included).
4. `htdocs/` must contain `index.html`, `.htaccess`, `photo.jpg` and `assets/`.
5. Check the public URL in a browser: every language, `/kk/contact` after reload, `/abc` (404), mobile layout.

`.htaccess` redirects HTTP to HTTPS, serves the known routes (`/kk`, `/ru/contact`, ...) from `index.html`, answers other missing paths with a real HTTP 404 (body: the SPA 404 page) and sets security headers (CSP, HSTS, nosniff, X-Frame-Options, Referrer-Policy). When a page is added, add it to the route regex in `.htaccess`. The free subdomain uses InfinityFree's system-wide SSL certificate.

Hosting limitation: InfinityFree's anti-bot protection blocks automated clients (curl, fetchers), so the live site is checked in a real browser; automated tests run locally against the same build. The project is static and does not need a database, server runtime, cookies, or analytics.

## Licenses

- Source code: MIT, see `LICENSE`.
- Texts and the portrait photo: © 2026 Ilyas Aitkhozha, all rights reserved (not covered by the MIT license).
- Dependencies: React, React DOM, React Router, Vite, TypeScript, Tailwind CSS (MIT); lucide-react (ISC); Inter font via @fontsource-variable/inter (SIL Open Font License 1.1). Dev only: Playwright (Apache-2.0), @axe-core/playwright (MPL-2.0), ESLint (MIT).

## AI use

The first version was generated with Bolt.new from `prompts/01_initial_prompt.md`; later changes used Bolt.new, Gemini and Claude. Every AI exchange is recorded with its prompt, response and evaluation in `evidence/ai/`.
