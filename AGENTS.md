# Project conventions

## Scope

This is a static personal website. Keep the project free of backend services, databases, cookies, analytics, and trackers.

## Folder map

- `src/App.tsx` — routes, shared layout, and page views
- `src/content/` — complete visible copy and shared content types
- `src/index.css` — global visual system and responsive styles
- `public/photo.jpg` — portrait used on the home page
- `public/.htaccess` — Apache HTTPS and SPA routing rules

## Commands

- `npm install` — install dependencies
- `npm run dev` — local development
- `npm run build` — production build

## Conventions

- Put every visible string in all three content files with the same keys.
- Preserve the `kk`, `ru`, and `en` route prefixes and keep language switching on the current page.
- Use the existing dependencies and do not add new ones without a clear reason.
- Do not add personal data beyond the supplied content.
- Keep external links safe with a new tab and `noopener noreferrer`.
- Preserve keyboard access, visible focus, responsive behavior, and reduced-motion support.

## Acceptance criteria

- Home shows the name, photo, role, and menu without scrolling at 1280x720.
- Language switching keeps the current page and updates all visible text, title, and document language.
- The root route opens the saved language or English.
- Education includes KBTU, SITE, Information Systems, third year, Gymnasium No. 5 Astana, and four subjects.
- Experience includes Kazakhtelecom, the project with role and GitHub link, and the course.
- Contact includes links, privacy text, translated validation errors, and a mailto handoff.
- The mobile menu works at 375px without horizontal scrolling.
- Keyboard focus and image alternative text are present.
- Unknown paths show the multilingual 404 page.
