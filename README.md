# Ilyas Aitkhozha — personal website

A multilingual personal website for Ilyas Aitkhozha, built as a static React site. It presents education, experience, projects, activities, future plans, and contact details in Kazakh, Russian, and English.

## Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router
- lucide-react icons
- Inter Variable, self-hosted through `@fontsource-variable/inter`

## Commands

```text
npm install
npm run dev
npm run build
```

## Content

All visible copy lives in `src/content/kk.ts`, `src/content/ru.ts`, and `src/content/en.ts`. Shared content types are defined in `src/content/types.ts`.

## Deploy to InfinityFree

Live site: https://24b031612.freedev.app

1. `npm run build`
2. InfinityFree client area -> Hosting Accounts -> Manage -> File Manager -> `htdocs/`.
3. Remove old files, upload a zip of the *contents* of `dist/` and extract it directly into `htdocs/` (or upload the files themselves; make sure the hidden `.htaccess` is included).
4. `htdocs/` must contain `index.html`, `.htaccess`, `photo.jpg` and `assets/`.
5. Check the public URL in a browser: every language, `/kk/contact` after reload, `/abc` (404), mobile layout.

`.htaccess` redirects HTTP to HTTPS and sends unknown paths to `index.html` so client-side routes work after reload. The free subdomain uses InfinityFree's system-wide SSL certificate.

Hosting limitation: InfinityFree's anti-bot protection blocks automated clients (curl, fetchers), so the live site is checked in a real browser; automated tests run locally against the same build. The project is static and does not need a database, server runtime, cookies, or analytics.

## Licenses

The project uses React, React DOM, React Router, Vite, TypeScript, Tailwind CSS, lucide-react, and Inter Variable. Their licenses are included with the installed packages; these are permissive open-source dependencies. The portrait is user-provided project content.
