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

Run the production build, then upload everything inside `dist/` to the hosting account's public web directory. Keep `dist/.htaccess` in the uploaded files so HTTPS redirects and client-side routes continue to work. The project is static and does not need a database, server runtime, cookies, or analytics.

## Licenses

The project uses React, React DOM, React Router, Vite, TypeScript, Tailwind CSS, lucide-react, and Inter Variable. Their licenses are included with the installed packages; these are permissive open-source dependencies. The portrait is user-provided project content.
