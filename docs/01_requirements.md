# T1. Requirements baseline and Agile plan

Project: personal website of Ilyas Aitkhozha (KBTU, Information Systems, 3rd year)
Version: 0.1 (before Checkpoint #01)
Date: 28 November 2026

## 1. Context

### 1.1 Target audience
| Audience | What they want |
|---|---|
| A1. Teacher / course assessor | Check required content, three languages, engineering evidence |
| A2. Recruiter or internship mentor (data / ML roles) | Quickly see skills, experience, projects and a way to get in touch |
| A3. Hackathon teammates, fellow students | Find projects and a GitHub link |

### 1.2 User goals
- G1. Understand in under 10 seconds who Ilyas is and what he studies.
- G2. See education, completed subjects, experience and projects with accurate descriptions.
- G3. Read the whole site in Kazakh, Russian or English and switch language at any time.
- G4. Contact Ilyas without him exposing a phone number or address.

### 1.3 Scope
In scope: a static, multi-page personal website in three languages (KK, RU, EN), responsive for mobile and desktop, hosted for free on InfinityFree over HTTPS. Pages: Home, Education, Experience & Projects, Beyond Study, Contact, 404.

### 1.4 Constraints
- C1. Free InfinityFree hosting and a free subdomain only. No paid host, domain or vibe-coding subscription.
- C2. Static files only (HTML, CSS, JS) - InfinityFree free plan, no Node server; outgoing PHP mail is not relied on.
- C3. First version generated with a vibe-coding platform (Bolt.new, free tokens).
- C4. Individual work; deadline 6 December 2026 23:59:59.
- C5. Only truthful information that the author agrees to publish.

### 1.5 Exclusions (explicitly out of scope)
- Login / authentication (no private content is published, so there is nothing to protect; a cosmetic login gets no credit).
- Database, comments, CMS, blog, analytics, cookies, tracking.
- Server-side sending of contact messages.
- Grades, phone number, home address, ID numbers, scans of documents.

### 1.6 Risks
| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R-01 | AI generates fabricated or exaggerated claims | High | High | Content given verbatim in the prompt; every text reviewed against the content inventory (T2) |
| R-02 | Poor or machine-like Kazakh translation | Medium | High | Author reviews KK text himself; consistent glossary of terms |
| R-03 | Bolt free tokens run out | Medium | Medium | Narrow prompts, one change per prompt; manual fixes after export |
| R-04 | InfinityFree SPA routing / HTTPS / caching problems | Medium | Medium | Multi-page static build, test the public URL, force HTTPS via .htaccess |
| R-05 | Oversharing personal data | Low | High | Data classification (T2), privacy statement, no phone/address |
| R-06 | Deadline pressure (8 days) | Medium | High | Two short iterations, MUST items first |

## 2. Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | The site has a Home page with a photo, name, one-sentence introduction and links to the other pages. | MUST |
| FR-02 | Every page shows a language selector (KK / RU / EN) in the header. | MUST |
| FR-03 | Switching language keeps the visitor on the same page in the chosen language. | MUST |
| FR-04 | The Education page shows KBTU, School of IT and Engineering, major Information Systems, year of study, and the previous school (Gymnasium No. 5, Astana). | MUST |
| FR-05 | The Education page lists completed subjects with a short accurate description of each. | MUST |
| FR-06 | The Experience & Projects page shows work experience (Kazakhtelecom), the hackathon project with a GitHub link, and the DataGroup course certificate (text only). | MUST |
| FR-07 | The Beyond Study page shows hobbies, extracurricular activities and future plans. | MUST |
| FR-08 | The Contact page shows Telegram, e-mail and GitHub links and a short privacy statement. | MUST |
| FR-09 | The Contact page has a message form (name, message) that validates input and opens the visitor's mail app with a prepared e-mail; nothing is stored or sent by the site. | SHOULD |
| FR-10 | A header navigation menu is available on every page; on small screens it collapses into a menu button. | MUST |
| FR-11 | A 404 page in three languages offers a link back to Home. | SHOULD |
| FR-12 | The selected language is remembered for the next visit (localStorage); the URL stays the source of truth. | COULD |

## 3. Non-functional requirements

| ID | Category | Requirement | How it is checked |
|---|---|---|---|
| NFR-01 | Responsiveness | Layout works without horizontal scrolling from 320 px to 1920 px wide. | Manual check at 320, 375, 768, 1280, 1920 px |
| NFR-02 | Usability | Any page is reachable from any other page in at most 2 clicks; the active page is highlighted in the menu. | Navigation tests |
| NFR-03 | Accessibility | WCAG 2.1 AA basics: semantic landmarks, alt text, visible focus, keyboard navigation, contrast >= 4.5:1, `lang` attribute per page; animations respect `prefers-reduced-motion`. | Lighthouse Accessibility >= 90, axe, keyboard test |
| NFR-04 | Privacy | No phone, address, grades, IDs or document scans; no cookies, analytics or third-party trackers. | Content review, network tab check |
| NFR-05 | Security | Site served only over HTTPS (HTTP redirects to HTTPS); no secrets in the repository; form input never inserted as HTML. | curl / browser check, code review, secret scan |
| NFR-06 | Performance | Lighthouse Performance >= 85 on mobile; total page weight < 1.5 MB; photo served as optimized WebP/JPEG. | Lighthouse on the deployed URL |
| NFR-07 | Maintainability | Texts for all languages live in separate content files, not inside layout code; README and AGENTS.md describe structure and commands. | Code review |
| NFR-08 | Compatibility | Works in the latest Chrome, Firefox, Safari (iOS) and Edge. | Browser tests |
| NFR-09 | Internationalization | All pages use UTF-8; Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) render correctly on the deployed site. | Visual check on public URL |

## 4. User stories and acceptance criteria

**US-01. First impression.** As a recruiter, I want to see who Ilyas is on the first screen, so that I can decide quickly whether his profile is relevant.
- AC-01. Given I open the Home page, When it loads, Then I see the name, photo, role ("Information Systems student, KBTU / aspiring Data Scientist") and the menu without scrolling on a 1280x720 screen.
- AC-02. Given I am on Home, When I click a menu item, Then the matching page opens.

**US-02. Language choice.** As a Kazakh-, Russian- or English-speaking visitor, I want to switch the language on any page, so that I can read the site in my language.
- AC-03. Given I am on any page in one language, When I choose another language, Then the same page opens in the chosen language and all visible text (menu, buttons, headings, content, page title) is in that language.
- AC-04. Given I chose a language, When I open the site root again later, Then the site opens in the language I chose last.

**US-03. Education.** As an assessor, I want to see education details, so that I can confirm the required content.
- AC-05. Given I open Education, When the page loads, Then I see KBTU, SITE, Information Systems, 3rd year, Gymnasium No. 5 (Astana) and at least 4 subjects with descriptions.

**US-04. Experience and projects.** As a recruiter, I want to see real experience and projects, so that I can judge practical skills.
- AC-06. Given I open Experience & Projects, When the page loads, Then I see the Kazakhtelecom role with dates, the Decentrathon 5.0 project with my role and a GitHub link, and the DataGroup course.
- AC-07. Given I click the GitHub link, When it opens, Then it opens in a new tab with `rel="noopener noreferrer"`.

**US-05. Contact.** As a visitor, I want to contact Ilyas safely, so that I can send an offer or question.
- AC-08. Given I open Contact, When the page loads, Then I see Telegram, e-mail and GitHub links and a privacy statement.
- AC-09. Given I submit the form with an empty name or a message shorter than 10 characters, When I press Send, Then an error message in the current language appears next to the field and nothing opens.
- AC-10. Given I fill the form correctly, When I press Send, Then my mail app opens with the address, subject and message filled in.

**US-06. Mobile use.** As a visitor on a phone, I want a readable layout, so that I can use the site without zooming.
- AC-11. Given a 375 px wide screen, When I open any page, Then there is no horizontal scroll, text is at least 16 px and the menu opens with a menu button.

**US-07. Accessibility.** As a keyboard or screen-reader user, I want to navigate the site, so that I can read all content.
- AC-12. Given I use only the keyboard, When I press Tab, Then every link, button and form field is reachable with a visible focus outline, in a logical order.
- AC-13. Given a screen reader, When it reads a page, Then the page language is announced correctly and the photo has alternative text.

**US-08. Wrong address.** As a visitor who typed a wrong URL, I want a helpful page, so that I am not lost.
- AC-14. Given I open a non-existing URL, When the server answers, Then a 404 page in three languages with a link to Home is shown.

## 5. Prioritized backlog

| # | Item | Stories / reqs | Priority | Iteration |
|---|---|---|---|---|
| B-01 | Page skeleton, header, footer, navigation, 5 pages | US-01, FR-01, FR-10 | MUST | 1 |
| B-02 | Content files KK / RU / EN and language switcher | US-02, FR-02, FR-03 | MUST | 1 |
| B-03 | Education, Experience & Projects, Beyond Study content | US-03, US-04, FR-04..07 | MUST | 1 |
| B-04 | Contact page with links and privacy statement | US-05, FR-08 | MUST | 1 |
| B-05 | Responsive layout and mobile menu | US-06, NFR-01 | MUST | 1 |
| B-06 | Deploy first version to InfinityFree (HTTPS) | NFR-05 | MUST | 1 |
| B-07 | Contact form validation + mailto | AC-09, AC-10, FR-09 | SHOULD | 2 |
| B-08 | Accessibility fixes (focus, contrast, reduced motion) | US-07, NFR-03 | MUST | 2 |
| B-09 | 404 page, .htaccess (HTTPS redirect, error page) | US-08, FR-11 | SHOULD | 2 |
| B-10 | Remember language in localStorage | AC-04, FR-12 | COULD | 2 |
| B-11 | Performance: optimized photo, Lighthouse fixes | NFR-06 | SHOULD | 2 |
| B-12 | Subtle entrance animations | - | COULD | 2 |

### Iterations
- **Iteration 1 (28 Nov - 1 Dec):** B-01..B-06. Goal: a deployed, complete three-language site. Ends with Checkpoint #03 (prototype review).
- **Iteration 2 (2 Dec - 5 Dec):** B-07..B-12, testing, agentic review, corrections. Ends with Checkpoints #04 and #05.

## 6. Checkpoint change log

| Checkpoint | Date | Teacher feedback | What changed |
|---|---|---|---|
| #01 Requirements approval | not held | - | The author did not show the requirements to the teacher before submission |
| #02 Design approval | not held | - | Not shown |
| #03 Prototype review | not held | - | Instead: self-review of the deployed v1 on 29.11 found DEF-03 (404), fixed the same day |
| #04 Quality review | not held | - | Instead: automated tests (29), agentic review E07 and one user test |
| #05 Launch review | at submission | - | Demonstration expected at the defence |

Because no teacher checkpoints took place, the two iterations were driven by the author's own reviews: iteration 1 (28-29 Nov) ended with the first deployment; iteration 2 (29 Nov - 1 Dec) with tests, the agentic review and the release.
