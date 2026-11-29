# Project memory

## Product intent & audience

- Multilingual personal portfolio for Ilyas Aitkhozha — KBTU Information Systems (3rd year) student, aspiring Data Scientist.
- Languages: Kazakh (kk), Russian (ru), English (en) — all content fully translated.
- Audience: recruiters, hackathon organizers, academic contacts, peers.
- Pages: Home, Education, Experience & Projects, Beyond Study, Contact, 404.

## Brand personality & voice

- Professional, editorial, understated; data-science focused.
- Privacy-first stance is part of the brand: site explicitly states no cookies, analytics, trackers, or data storage.
- Tone is honest and modest — publishes only what the author chooses (no phone, address, grades).

## Visual design & UX direction

- Editorial layout using a portrait photo on the home page; composition tuned for 1280×720 desktop without breaking mobile.
- Responsive with mobile menu; keyboard-accessible navigation and skip-link.
- Self-hosted fonts (no external font CDN).
- Contact form is client-only: validates name (required) and message (≥10 chars), then opens visitor's mail app via `mailto:` with prefilled subject — no backend, no data sent or stored.
- Language switcher preserves current route; language preference saved across sessions.
- Apache deployment: `.htaccess` handles HTTPS redirect and SPA route fallback.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript, Tailwind CSS, lucide-react icons, `@/` path alias.
- Content model is a single structured source (per-locale nested objects) driving all pages, metadata, form labels, and error messages.
- Routing: language-aware routes (e.g. `/ru/experience`); shared layout renders route outlet.
- Type check, lint, and production build all pass before delivery.
- Deployment target: InfinityFree — upload `dist/` contents to public folder.
- README and project guidelines maintained for deployment/maintenance.

## Open questions & assumptions

- Language preference assumed stored in localStorage (not yet confirmed in code review).
- Photo asset source and final dimensions not specified beyond "portrait in a park, dark blue shirt."
- Exact color palette / typography tokens not yet documented beyond "editorial" direction.