# E07 - Agentic code review (Gemini)

- Purpose: review against requirements, security, accessibility and maintainability (T7)
- Tool: Gemini (Gemini web app, new chat). Model: not recorded by the author
- Date: 1 December 2026, about 09:45 - 09:50 (Asia/Qyzylorda)
- Context engineering: one attached file `review_context.md` (requirements and NFRs, design decisions, repository map, full source of all code files, `.htaccess`, `package.json`) generated from commit `3eaf1a9`
- Complete response: `evidence/ai/E07_gemini_review_raw.csv` (10 findings, verbatim)

## Exact prompt
```
You are a senior reviewer. The attached file contains the requirements, design decisions, repository map and full source code of my personal website.
Review the code against: (1) the acceptance criteria and NFRs, (2) security (XSS, links, headers, secrets, dependencies, .htaccess), (3) accessibility (WCAG 2.1 AA), (4) maintainability.
Give at most 10 findings as a table: ID, file and line or component, category, severity (high/medium/low), problem, concrete suggested fix. Only report problems you can point to in the code. Do not rewrite the whole project and do not suggest a different framework.
```

## How each finding was verified
Every finding was checked in the code before deciding. Status codes and headers were measured on a real Apache 2.4 (mod_rewrite, mod_headers, mod_ssl) serving `dist/` with `public/.htaccess`, because InfinityFree runs Apache but blocks automated clients. Raw output: `evidence/tests/apache_check.txt`, tests TC-22 and TC-23 (`tests/apache.spec.ts`).

## Decisions

| ID | Finding (short) | Verified? | Decision | Reason and evidence |
|---|---|---|---|---|
| F-01 | Home role line does not say "Information Systems student, KBTU" (AC-01) | No - the claim is wrong | **Rejected** | The first screen shows the label "Information Systems · KBTU" directly above the name and the role "Third-year student. Future Data Scientist."; the AC text in brackets describes the content, not an exact string. TC-01 checks name, photo, role and menu in the 1280x720 viewport and passes. Changing the copy would make the three languages longer without new information. |
| F-02 | `.htaccess` sends every unknown path to `index.html` with status 200 (soft 404) | Yes - Apache returned **200** for `/abc`, `/xx/contact`, `/en/unknown` | **Corrected** | The problem is real, but the suggested fix (`[R=404,L]` or removing the catch-all) would either break deep links such as `/ru/contact` after reload or send a 404 without the SPA page. Implemented instead: only the known routes `^(kk|ru|en)(/(education|experience|beyond|contact))?/?$` are rewritten to `index.html` (200); any other missing path falls through to `ErrorDocument 404 /index.html`, so Apache answers **404** and React still shows the three-language 404 page. Measured: known routes 200, unknown 404 (TC-22). |
| F-03 | No security headers (CSP, nosniff, X-Frame-Options, Referrer-Policy, HSTS) | Yes - none were sent | **Accepted** (with one change) | Added in `<IfModule mod_headers.c>`: `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, HSTS and a strict CSP (`default-src 'self'`, no inline script or style is needed by the build). Change: HSTS without `includeSubDomains`, because the site has no own subdomains and the setting cannot be withdrawn quickly from browsers. TC-23 checks the headers and that the CSP blocks nothing on 6 pages (no console violations). |
| F-04 | 404 page sets `<html lang="en">` while the `<h1>` is Kazakh | Yes | **Accepted** | The 404 page now uses the remembered language (localStorage, else English) for `<html lang>`, title and the `<h1>`; that language is shown first, the other two follow as `<h2>` with their own `lang`. TC-21. |
| F-05 | Muted grey `#66625b` and accent `#2f3fd6` are "borderline" on cards; darken them | No - measured values pass | **Rejected** | Measured contrast: `#66625b` on `#f3f1ec` 5.37:1, on `#e6e3dc` 4.73:1; `#2f3fd6` on `#e6e3dc` 5.85:1, on `#f3f1ec` 6.64:1 - all above 4.5:1 (WCAG AA). axe-core reports no contrast violation on any page in 3 languages. The finding itself says the values are above the threshold; darkening would change the approved design without an accessibility gain. |
| F-06 | After invalid submit focus stays on the button; errors not announced | Yes | **Accepted** | Focus moves to the first invalid field; error paragraphs have `role="alert"`. TC-19. |
| F-07 | Escape closes the mobile menu but focus is lost; menu should close on route change | Yes | **Accepted** | `ref` on the menu button: Escape closes the menu and returns focus to the button; the menu also closes on every route change. Extended TC-11. (The part about the language switcher's DOM order was not changed: it sits after the menu in reading order, which is logical.) |
| F-08 | Footer text split on `' · '` inside one translation string | Yes | **Accepted** | `footer` is now `{ copyright, privacy }` in `SiteContent` and all three content files. |
| F-09 | Dead CSS `.not-found-links`; unused `noscript` content key | Yes | **Accepted** | Both removed (the `<noscript>` text lives in `index.html`). |
| F-10 | E-mail address duplicated; footer "Privacy" link does not scroll to `#privacy` | Yes - clicking Privacy left the page at the top | **Accepted** | Content files build the mailto link from `CONTACT_EMAIL` (`src/lib/mailto.ts`); `Layout` scrolls to the hash after navigation (and to the top otherwise). TC-20. |

Summary: 7 accepted (F-03, F-04, F-06, F-07, F-08, F-09, F-10), 1 corrected (F-02), 2 rejected (F-01, F-05). Test suite after the review: 29 / 29 passed (`evidence/tests/run4_after_review.txt`).
