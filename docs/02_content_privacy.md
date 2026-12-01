# T2. Content, privacy and ethical review

Version: 0.1 (before Checkpoint #01). The full texts in all three languages are in `prompts/01_initial_prompt.md` (section "CONTENT") and later in `src/content/{kk,ru,en}.ts`.

## 1. Content inventory

| ID | Page / section | Item | KK | RU | EN | Source | Owner |
|---|---|---|---|---|---|---|---|
| C-01 | All | Menu labels, buttons, footer, page titles, meta descriptions | ✓ | ✓ | ✓ | Written by author (AI-assisted translation, reviewed) | Ilyas Aitkhozha |
| C-02 | Home | Name, role line, introduction | ✓ | ✓ | ✓ | Author | Ilyas Aitkhozha |
| C-03 | Home | Portrait photo (`photo.jpg`, outdoor, spring 2026) | - | - | - | Personal photo of the author, only the author in frame | Ilyas Aitkhozha |
| C-04 | Education | KBTU, SITE, Information Systems, 3rd year, Almaty | ✓ | ✓ | ✓ | Author | Ilyas Aitkhozha |
| C-05 | Education | Previous school: Gymnasium No. 5, Astana | ✓ | ✓ | ✓ | Author | Ilyas Aitkhozha |
| C-06 | Education | 4 completed subjects + descriptions | ✓ | ✓ | ✓ | Author, descriptions based on course content | Ilyas Aitkhozha |
| C-07 | Experience | Kazakhtelecom, Expert Data Miner, Oct 2025 - Jan 2026, 3 achievements | ✓ | ✓ | ✓ | Author's CV | Ilyas Aitkhozha |
| C-08 | Projects | InVision U - AI Candidate Scoring System (Decentrathon 5.0, team of 4, author did the AI part) | ✓ | ✓ | ✓ | Project README | Team of 4; description of the author's own part only |
| C-09 | Projects | Link to github.com/Ilyas-aitkhozha/Indrive-AI | - | - | - | Public repository | Ilyas Aitkhozha |
| C-10 | Achievements | DataGroup Qazaqstan course "Data Analytics: Advanced Excel, SQL, Python, Power BI", Jan-Jul 2026, 174 academic hours (text only) | ✓ | ✓ | ✓ | Certificate (kept offline) | Ilyas Aitkhozha |
| C-11 | Beyond Study | Hobbies (football, video games), extracurricular (hackathons), future plans | ✓ | ✓ | ✓ | Author | Ilyas Aitkhozha |
| C-12 | Contact | Telegram, e-mail, GitHub links, privacy statement, form labels and validation messages | ✓ | ✓ | ✓ | Author | Ilyas Aitkhozha |
| C-13 | All | Icons (lucide-react) | - | - | - | lucide.dev | ISC License |
| C-14 | All | Font Inter (self-hosted via @fontsource) | - | - | - | rsms.me/inter | SIL Open Font License 1.1 |

No photographs or information about other people are published. The hackathon teammates are not named, so no permission is needed; only the author's own part of the work is described.

## 2. Classification of personal details

| Detail | Class | Reason |
|---|---|---|
| Full name (Ilyas Aitkhozha) | Public | Needed for a personal website |
| University, school (SITE), major, year | Public | Required content |
| Previous school (Gymnasium No. 5, Astana) | Public | Required content; graduation year omitted |
| Completed subjects | Public | Required content; **grades omitted** |
| Work experience at Kazakhtelecom (role, dates, achievements) | Public | From the public CV; no internal company data, no client data |
| Hackathon project and role | Public | Public repository |
| DataGroup course name, dates, hours | Public | Achievement |
| Certificate scan, certificate number, QR code, patronymic | **Omitted** | Document and unique identifier; the assignment forbids publishing documents |
| Portrait photo | Public | Author agrees; no other people, no location details |
| Telegram username, e-mail address, GitHub | Public | Chosen contact channels |
| Student ID (24B031612) | Public, in the site address only | The author chose the subdomain `24b031612.freedev.app` as in the course example; the ID is not repeated on the pages |
| LinkedIn | Omitted | Author's choice |
| Phone number, home address, IIN / student ID, date of birth | **Private - never published** | Unnecessary personal data |
| Grades / GPA | **Private - never published** | Forbidden by the brief |
| Synthetic-data model metrics from the hackathon | Omitted | Could be misread as real-world results |

## 3. Privacy and ethical risk assessment

| Risk | Example | Mitigation |
|---|---|---|
| Oversharing | Phone, address, certificate number or a photo that reveals the home location appears on the site | Classification table above; final content review before each deploy; photo taken in a public place with no identifying details |
| Copyright | Template, images, fonts or icons copied from another site | Only own photo and own text; Inter (OFL) and lucide (ISC) are licensed for reuse; the layout is original (only inspired by minimal editorial portfolios, not copied); licenses listed in README |
| False claims | AI turns "participated in a hackathon" into "won" or "solution adopted by inDrive"; invents skills or percentages | Texts given verbatim in the prompt; every generated sentence compared with this inventory; only numbers from the author's CV are used; "team of 4, I did the AI part" is stated explicitly |
| Bias in generated text | AI adds clichés, gendered or exaggerated self-praise, or a lower-quality Kazakh version than English | Neutral factual tone; the three versions are reviewed side by side for equal completeness and meaning |
| Account security | Hosting, GitHub or Bolt account is taken over and the site is defaced | Unique strong passwords and 2FA on GitHub and e-mail; no passwords or FTP data in the repository or in the submission; source backed up in GitHub |
| Spam / harvesting of the contact | E-mail address collected by bots | Contact via Telegram and a mailto form; e-mail shown only as a link; no phone published |

## 4. Contact method

The site offers three channels: Telegram (@Tsukiakar1), e-mail (mailto link) and GitHub. The contact form does not send or store anything: it checks the input and opens the visitor's own mail app with the message pre-filled. No phone number or address is shown. This is explained in the privacy statement on the Contact page.
