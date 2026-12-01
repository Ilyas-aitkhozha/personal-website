# E05 - Testing: test plan from the acceptance criteria (Gemini)

- Purpose: testing (T6) - turn AC-01..AC-14 into a test plan before writing tests
- Tool: Gemini (Gemini web app, new chat outside the project). Model: not recorded by the author
- Date: 29 November 2026, about 16:48 - 16:51 (Asia/Qyzylorda)
- Context engineering: the prompt contained the route map, form rules, hosting URL and the full list of acceptance criteria; the AI was told not to write code
- Screenshot of the chat: not saved; the answer was exported as a table (CSV) and is kept verbatim

## Exact prompt
```
I am testing my personal website (React SPA, 3 languages kk/ru/en, routes /:lang, /:lang/education, /:lang/experience, /:lang/beyond, /:lang/contact, unknown paths show a 404 page, contact form validates name required and message >= 10 chars then opens mailto, hosted on InfinityFree at https://24b031612.freedev.app).
Acceptance criteria:
AC-01 Home shows name, photo, role and menu without scrolling at 1280x720.
AC-02 Menu links open the matching page.
AC-03 Switching language keeps the page; all visible text, title and <html lang> change.
AC-04 "/" opens the last chosen language, otherwise English.
AC-05 Education shows KBTU, SITE, Information Systems, 3rd year, Gymnasium No. 5 Astana, 4 subjects.
AC-06 Experience shows Kazakhtelecom with dates, the hackathon project with role and GitHub link, the course.
AC-07 External links open in a new tab with rel="noopener noreferrer".
AC-08 Contact shows Telegram, e-mail, GitHub links and a privacy statement.
AC-09 Empty name or message shorter than 10 characters shows an error in the current language; nothing opens.
AC-10 Valid form opens the mail app with address, subject and message.
AC-11 At 375 px no horizontal scroll, text >= 16 px, menu button works.
AC-12 Keyboard only: every link, button and field reachable with visible focus in logical order.
AC-13 Correct page language; photo has alt text.
AC-14 Unknown path shows the 404 page.
Write a test plan as a table: Test ID, AC covered, type (automated / manual), preconditions, steps, expected result. At least 14 tests, covering navigation, language switching, responsive layout, links, the form, accessibility, browser compatibility, error handling and checks on the deployed site. Mark which tests can be automated with Playwright and which must be done by hand. Do not write code.
```

## Complete response
The full answer (a 15-row table, TC-01..TC-15) is saved verbatim as `evidence/tests/E05_ai_test_plan.csv`.

## Evaluation
| Point | Decision | Reason / evidence |
|---|---|---|
| All 14 AC covered, one test per AC + cross-browser TC-15 | Accepted | Traceability table in `docs/04_test_plan.md` |
| Split automated / manual | Accepted with changes | TC-12 (keyboard) was marked manual only; I added an automated part TC-12a (Tab cycle with visible-outline check) and kept the manual walk-through. TC-10 was manual only; I extracted `buildMailto` / `validateContact` into `src/lib/mailto.ts` and test the exact mailto URL automatically (TC-10a) |
| TC-14 suggests running Playwright and Ctrl+F5 against the deployed URL | Corrected | The live InfinityFree site blocks automated clients (anti-bot protection), so automated tests run on the same build locally (`vite preview`); deep-link refresh on the live site stays a manual check |
| TC-15 cross-browser with Playwright engines | Kept manual | Only Chrome is available in the test environment; Firefox/Edge/Safari are checked by hand |
| Missing in the plan | Added | Accessibility scan with axe-core (WCAG 2.1 A/AA) on all pages in 3 languages; regression tests TC-16..TC-18 for the defects found later |
| Result | | 24 automated tests; run 1: 17/21 passed (contrast defect found), run 2 and 3: 24/24 |
