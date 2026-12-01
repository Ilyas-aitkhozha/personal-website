# T6. Test plan, traceability and defects

Test plan source: AI exchange E05 (`evidence/tests/E05_ai_test_plan.csv`, 15 tests TC-01..TC-15), extended with regression tests TC-16..TC-18 and an axe-core scan.
Automated suite: `tests/site.spec.ts` (Playwright 1.65 + @axe-core/playwright, Chrome), run with `npm run test:e2e` against the production build (`vite preview`).
The live InfinityFree site blocks automated clients, so deployed-site checks are manual (D-xx in `evidence/deploy_v1*/`).

## 1. Requirements traceability (AC -> test -> result)

| AC | Requirement | Test(s) | Type | Result (run 2, 29.11 16:55) |
|---|---|---|---|---|
| AC-01 | Home shows name, photo, role, menu without scrolling at 1280x720 | TC-01 | Auto | Pass |
| AC-02 | Menu links open the matching page | TC-02 | Auto | Pass |
| AC-03 | Language switch keeps page; text, title, `<html lang>` change | TC-03 | Auto | Pass |
| AC-04 | `/` opens last chosen language, else English | TC-04 | Auto | Pass |
| AC-05 | Education content (KBTU, SITE, IS, 3rd year, Gymnasium No. 5, 4 subjects) | TC-05 x3 languages | Auto | Pass |
| AC-06 | Experience: job with dates, project with role and link, course | TC-06 | Auto | Pass |
| AC-07 | External links: new tab + `noopener noreferrer` | TC-07 | Auto | Pass |
| AC-08 | Contact links and privacy statement | TC-08 | Auto | Pass |
| AC-09 | Invalid form: translated errors, nothing opens | TC-09 (en, kk) | Auto | Pass |
| AC-10 | Valid form opens mail app with address, subject, message | TC-10a (validation + exact mailto URL) / TC-10 (real browser) | Auto / Manual | Pass / Pass: Firefox mailto chooser -> Gmail compose window opened with recipient, subject "Сообщение с сайта" and the name + message in the body (`evidence/manual/TC-10_gmail_compose_from_form.png`, 1 Dec) |
| AC-11 | 375 px: no horizontal scroll, text >= 16 px, menu button works | TC-11 (15 pages) | Auto | Pass |
| AC-12 | Keyboard access with visible focus | TC-12a (Tab cycle with visible outline on every stop), TC-18, TC-19, TC-11 (Escape) | Auto | Pass |
| AC-13 | Correct page language, photo alt text | TC-13, TC-17, TC-18 | Auto | Pass |
| AC-14 | Unknown path shows 404 | TC-14 x3 paths, TC-17, TC-21, TC-22 (real HTTP 404 on Apache); D-06 on live site | Auto + Manual | Pass (failed on live v1, fixed in `80fd364`; HTTP status fixed after E07) |
| NFR-03 | WCAG 2.1 A/AA (axe-core) on all pages incl. 404, 3 languages | A11Y x3 | Auto | Pass (failed in run 1, fixed) |
| DD-02 | Back button returns to previous language | TC-16 | Auto | Pass |
| NFR-08 | Chrome, Firefox, Safari, Edge | TC-15 | Manual + Auto | Pass: Chrome (automated suite), Firefox (release checks), Safari iOS (D-04), Microsoft Edge on Windows (`evidence/manual/TC-15_edge_*.png`, 1 Dec) |
| NFR-05 | HTTPS, HTTP redirect, security headers | D-02, D-05 (live); TC-23 (Apache) | Manual + Auto | Pass |
| NFR-09 | UTF-8, Kazakh letters on deployed site | D-03 | Manual (live) | Pass |

## 2. Test runs

| Run | Commit | Result | Raw output |
|---|---|---|---|
| 1 | `6740d59` | 17 passed, 4 failed | `evidence/tests/run1_before_fixes.txt`, `run1_results.json` |
| 2 | `b2a3630` | 24 passed, 0 failed | `evidence/tests/run2_after_fixes.txt`, `run2_results.json` |
| 4 | review fixes commit | 29 passed (incl. TC-19..TC-23, Apache TC-22/23 with `APACHE_URL`) | `evidence/tests/run4_after_review.txt`, `run4_results.json` |
| 3 | `3eaf1a9` | 24 passed (TC-12a also 10/10 on repeat) | `evidence/tests/run3_after_translation_review.txt`, `run3_results.json` |

## 3. Defects found and corrected

| ID | Found by | Defect | Fix | Verified by |
|---|---|---|---|---|
| DEF-01 | Inspection of generated code | Unused `@supabase/supabase-js` brought a high-severity `ws` advisory | Removed (`cb69de7`) | `npm audit --omit=dev`: 0 vulnerabilities |
| DEF-02 | Inspection | Hard-coded English "KBTU / 2024 — present" in all languages | Moved to content files (`cb69de7`) | TC-05 |
| DEF-03 | Manual check of live site (D-06) | `/abc` showed English Home instead of 404 (AC-14) | `LanguageGuard` (E06, `80fd364`) | TC-14, live re-check |
| DEF-04 | axe-core, run 1 | Secondary grey `#77736c` on `#f3f1ec` = 4.17:1 (< 4.5:1, NFR-03): language buttons, footer, contact labels, form hint | Grey changed to `#66625b` (5.37:1 on page, 4.73:1 on cards) | A11Y x3 |
| DEF-05 | Code review after E04 | `<nav>` labelled "Home"; language buttons without `lang` / pressed state; divider read aloud | `navLabel` key in 3 languages, `role="group"`, `lang`, `aria-pressed`, `aria-hidden` divider | TC-18, axe |
| DEF-06 | Code review | Language switch used `replace`, so Back did not return to the previous language (contradicted DD-02) | Normal navigation (history entry) | TC-16 |
| DEF-07 | Live 404 screenshot | Three `<h1>` on the 404 page, no language marking per block | One `<h1>`, other languages `<h2>` (smaller), `lang` on each block | TC-17 |
| DEF-08 | E07 review F-02, measured on Apache | Unknown paths answered HTTP 200 (soft 404) | Route whitelist + `ErrorDocument 404 /index.html` | TC-22 (Apache): 404 |
| DEF-09 | E07 F-03 | No security headers | CSP, nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy, HSTS | TC-23 (Apache) |
| DEF-10 | E07 F-10 | Footer "Privacy" link did not scroll to the section | Scroll to hash in `Layout` | TC-20 |
| DEF-11 | E07 F-06, F-07, F-04 | Form errors not announced / focus lost; Escape lost focus; 404 language mismatch | `role=alert` + focus, menu button ref, remembered language on 404 | TC-19, TC-11, TC-21 |
| TEST-02 | Run 3 | Flaky test: TC-12a pressed Tab before the app had rendered, so the first focus was not on the skip link (failed once, passed 5/5 on repeat) | Test waits for the `<h1>` before pressing Tab | Run 3 + 10 repeats, all passed |
| TEST-01 | Run 1 | Test defect (not a site defect): TC-12a pressed Tab 30 times on a page with ~16 controls and treated focus returning to `<body>` as a failure | Loop stops when focus leaves the page | Run 2 |

## 4. Manual tests done by the author
- TC-10: form -> Firefox mailto chooser -> Gmail compose pre-filled (1 Dec).
- TC-14 (live): `/abc` answers HTTP 404 with the 404 page; `/kk/contact` and `/ru/...` survive reload (29 Nov, 1 Dec).
- TC-15: Firefox (desktop), Safari (iPhone), Microsoft Edge (Windows) on the public URL.
- User test with one other person (`docs/05_user_test.md`).
- Keyboard access (TC-12) is covered by the automated tests TC-12a, TC-18, TC-19 and TC-11 instead of a separate manual walk-through.
