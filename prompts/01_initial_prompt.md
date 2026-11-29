Build my personal website. Follow the requirements, design and content below exactly. Do not invent any facts, numbers, skills, awards or links that are not in the CONTENT section.

## Tech
- React 18 + TypeScript + Vite + Tailwind CSS + react-router-dom. Icons: lucide-react. Font: @fontsource-variable/inter (self-hosted, no Google Fonts or other CDN requests).
- Static build only (it will be uploaded to free Apache hosting, InfinityFree). No backend, no database, no cookies, no analytics.
- Use BrowserRouter. Add `public/.htaccess` that (1) redirects HTTP to HTTPS and (2) rewrites any path that is not an existing file to `/index.html`.

## Languages (most important)
- Three languages: Kazakh (kk), Russian (ru), English (en). The language is the first URL segment.
- Routes: `/:lang` (Home), `/:lang/education`, `/:lang/experience`, `/:lang/beyond`, `/:lang/contact`, and `*` -> NotFound. An unknown lang also shows NotFound.
- `/` redirects to the language saved in localStorage key `lang`, otherwise to `/en`. Wrap localStorage in try/catch.
- All visible text comes from `src/content/kk.ts`, `src/content/ru.ts`, `src/content/en.ts`. Each exports an object typed as `SiteContent` (defined in `src/content/types.ts`), so a missing key fails the build. No visible text hard-coded in components.
- A language switcher "ҚАЗ | РУС | ENG" is in the header on every page. Switching keeps the same page (replace only the first path segment) and saves the choice.
- A `usePageMeta` hook sets `<html lang>`, `document.title` ("<Page> — Ilyas Aitkhozha" in the current language) and the meta description for every page.
- `index.html`: `<meta charset="UTF-8">`, viewport meta, `<noscript>` message in all three languages.

## Pages and components
- `Layout`: skip-to-content link, `Header` (name on the left, nav links, language switcher; on screens < 768 px the nav collapses into a menu button with `aria-expanded`, closes on Esc and on link click), `<main id="main">`, `Footer` (© 2026 Ilyas Aitkhozha, link to the privacy section on Contact).
- Active nav link has `aria-current="page"` and an underline.
- Home: small uppercase label, very large two-line name, role line, intro paragraph, two buttons (Experience, Contact), portrait photo on the right (on mobile above the text), and a strip of three facts below.
- Education: university block, previous school block, grid of subject cards.
- Experience: work experience block with bullet points, project card with role, stack tags and a GitHub link, certificate block (text only, no image).
- Beyond: hobbies, extracurricular activities, future plans.
- Contact: list of links (Telegram, e-mail, GitHub), a form, and a privacy statement section with `id="privacy"`.
- Contact form: fields Name and Message with visible labels. On submit validate in the browser: name required (trimmed), message at least 10 characters. Show the error text from the content file under the field, set `aria-invalid` and `aria-describedby`. If valid, open `mailto:tsuk111akari@gmail.com` with an encoded subject and body. Do not send or store anything. Never insert user input as HTML.
- NotFound: heading and "back to home" link, shown in all three languages at once.
- External links open in a new tab with `rel="noopener noreferrer"`.
- Photo: use the uploaded image as `public/photo.jpg`, with alt text from the content file, explicit width/height, `loading="eager"` on Home.

## Design
- Minimal editorial style: warm off-white background (#F3F1EC), near-black text (#141414), one accent (#2F3FD6) for links and focus, thin 1 px rules (#D9D5CC), generous white space, small uppercase labels with letter spacing, very large bold name on Home. Square-cornered photo.
- Fully responsive from 320 px to 1920 px, no horizontal scroll, body text at least 16 px, contrast at least 4.5:1, visible focus outline on all interactive elements.
- Subtle fade/slide-in for sections; disable all animation when `prefers-reduced-motion: reduce`.

## Repository files
- `README.md`: what the site is, stack, commands (`npm install`, `npm run dev`, `npm run build`), how to deploy `dist/` to InfinityFree, content file locations, licenses of dependencies.
- `AGENTS.md`: scope, folder map, commands, conventions (all text in content files, same keys in all languages, no new dependencies without reason, no personal data beyond the content), acceptance criteria listed below.

## Acceptance criteria
- AC-01 Home shows name, photo, role and menu without scrolling at 1280x720.
- AC-03 Switching language keeps the page; all visible text, title and `<html lang>` change.
- AC-04 `/` opens the last chosen language.
- AC-05 Education shows KBTU, SITE, Information Systems, 3rd year, Gymnasium No. 5 Astana, 4 subjects.
- AC-06/07 Experience shows Kazakhtelecom, the project with role and GitHub link (new tab, noopener), the course.
- AC-08..10 Contact shows links and privacy text; invalid form shows translated errors; valid form opens mailto.
- AC-11 At 375 px no horizontal scroll, menu button works.
- AC-12/13 Full keyboard access with visible focus; correct `lang`; photo has alt text.
- AC-14 Unknown path shows the 404 page.

---

# CONTENT (use verbatim)

## en
- nav: Home | Education | Experience | Beyond Study | Contact
- langLabel: Language
- skip: Skip to content
- menuOpen: Open menu / menuClose: Close menu
- footer: © 2026 Ilyas Aitkhozha · Privacy
- noscript: This website needs JavaScript.
- meta.description: Personal website of Ilyas Aitkhozha, Information Systems student at KBTU and future Data Scientist.
- titles: Home | Education | Experience & Projects | Beyond Study | Contact | Page not found

### Home
- label: Information Systems · KBTU
- name: Ilyas / Aitkhozha
- role: Third-year student. Future Data Scientist.
- intro: I study Information Systems at Kazakh-British Technical University in Almaty and work with data: SQL, Python and machine learning. I have worked as an Expert Data Miner at Kazakhtelecom and built the AI part of a candidate-scoring system at the Decentrathon 5.0 hackathon.
- buttons: See experience | Contact me
- facts: Now — KBTU, 3rd year | Last role — Kazakhtelecom | Focus — ML, statistics, SQL
- photoAlt: Ilyas Aitkhozha outdoors in a park, wearing a dark navy sweatshirt

### Education
- label: 01 / Education
- heading: Education
- university: Kazakh-British Technical University (KBTU), Almaty — School of Information Technology and Engineering (SITE) — Bachelor's programme: Information Systems — 3rd year (2024 – present)
- school: Previous school — Gymnasium No. 5, Astana
- subjectsHeading: Completed subjects
- subjects:
  - Introduction to Machine Learning — Supervised and unsupervised learning: regression, classification, clustering and how to evaluate a model.
  - Object-Oriented Programming and Design — Classes, inheritance, polymorphism, and design principles for code that is easy to change.
  - IT Infrastructure and Computer Networks — Network models, TCP/IP, IP addressing and routing, and the services that keep IT systems running.
  - Advanced Statistics — Probability distributions, hypothesis testing and regression analysis for drawing conclusions from data.

### Experience
- label: 02 / Experience & Projects
- heading: Experience & Projects
- workHeading: Work experience
- job: Expert Data Miner — Kazakhtelecom — October 2025 – January 2026
  - Cut an address lookup query from 3 minutes to under 5 seconds per district by combining column pruning, CTE materialization and district-level indexing.
  - Automated the collection and structuring of about 3,900 residential complex listings in 59 cities of Kazakhstan (krisha.kz, korter.kz), geocoded the addresses and ran EDA to find geographic clusters for potential service expansion.
  - Cleaned, validated and standardized more than 50,000 address records: split raw strings into street type, name and house fields, removed duplicates and fixed inconsistent formatting.
- projectsHeading: Projects
- project: InVision U — AI Candidate Scoring System — Decentrathon 5.0, AI inDrive track, April 2026
  - role: Team of 4. I was responsible for the AI part.
  - text: A system that helps the admissions committee of inDrive's InVision U programme find candidates by growth potential, not only by grades. An XGBoost model gives a recommendation, SHAP values explain it, and a separate fairness audit checks for bias by city and school type. The final decision always stays with people.
  - tags: Python · XGBoost · scikit-learn · SHAP · FastAPI · React
  - link: View on GitHub → https://github.com/Ilyas-aitkhozha/Indrive-AI
- certHeading: Courses and certificates
- cert: Data Analytics: Advanced Microsoft Excel, SQL, Python and Power BI — DataGroup Qazaqstan — January – July 2026, 174 academic hours

### Beyond
- label: 03 / Beyond Study
- heading: Beyond Study
- hobbiesHeading: Hobbies
- hobbies: Football | Video games
- activitiesHeading: Extracurricular activities
- activities: Hackathons — Decentrathon 5.0 (AI inDrive track, 2026), where I worked on the AI part of a team project.
- plansHeading: Future plans
- plans: I want to become a Data Scientist. My next steps are to finish my degree at KBTU, go deeper into machine learning and statistics, and build more projects on real data.

### Contact
- label: 04 / Contact
- heading: Contact
- intro: The easiest way to reach me is Telegram or e-mail.
- links: Telegram — @Tsukiakar1 → https://t.me/Tsukiakar1 | E-mail — Write to me → mailto:tsuk111akari@gmail.com | GitHub — Ilyas-aitkhozha → https://github.com/Ilyas-aitkhozha
- form: heading "Send a message" | name "Your name" | message "Message" | submit "Open in e-mail app" | hint "The button opens your own e-mail app. This site does not send or store your message."
- errors: name "Please enter your name." | message "The message must be at least 10 characters long."
- mailSubject: Message from the website
- privacyHeading: Privacy
- privacy: This website does not use cookies, analytics or trackers and does not store any data. The contact form only opens your own e-mail app. I publish only information I chose to share: no phone number, address or grades.

### NotFound
- heading: Page not found
- link: Back to home

## ru
- nav: Главная | Образование | Опыт | Вне учёбы | Контакты
- langLabel: Язык
- skip: Перейти к содержанию
- menuOpen: Открыть меню / menuClose: Закрыть меню
- footer: © 2026 Ильяс Айтхожа · Конфиденциальность
- noscript: Для работы сайта нужен JavaScript.
- meta.description: Личный сайт Ильяса Айтхожи, студента направления «Информационные системы» в КБТУ и будущего Data Scientist.
- titles: Главная | Образование | Опыт и проекты | Вне учёбы | Контакты | Страница не найдена

### Home
- label: Информационные системы · КБТУ
- name: Ильяс / Айтхожа
- role: Студент 3 курса. Будущий Data Scientist.
- intro: Я учусь на направлении «Информационные системы» в Казахстанско-Британском техническом университете в Алматы и работаю с данными: SQL, Python и машинное обучение. Работал Expert Data Miner в «Казахтелекоме», а на хакатоне Decentrathon 5.0 сделал AI-часть системы оценки кандидатов.
- buttons: Смотреть опыт | Связаться
- facts: Сейчас — КБТУ, 3 курс | Последняя роль — «Казахтелеком» | Фокус — ML, статистика, SQL
- photoAlt: Ильяс Айтхожа в парке, в тёмно-синей кофте

### Education
- label: 01 / Образование
- heading: Образование
- university: Казахстанско-Британский технический университет (КБТУ), Алматы — Школа информационных технологий и инженерии (SITE) — Бакалавриат: «Информационные системы» — 3 курс (2024 – по настоящее время)
- school: Предыдущая школа — Гимназия № 5, Астана
- subjectsHeading: Пройденные предметы
- subjects:
  - Introduction to Machine Learning — Обучение с учителем и без: регрессия, классификация, кластеризация и оценка качества модели.
  - Object-Oriented Programming and Design — Классы, наследование, полиморфизм и принципы проектирования кода, который легко изменять.
  - IT Infrastructure and Computer Networks — Сетевые модели, TCP/IP, IP-адресация и маршрутизация, сервисы, на которых держатся IT-системы.
  - Advanced Statistics — Распределения вероятностей, проверка гипотез и регрессионный анализ для выводов на основе данных.

### Experience
- label: 02 / Опыт и проекты
- heading: Опыт и проекты
- workHeading: Опыт работы
- job: Expert Data Miner — «Казахтелеком» — октябрь 2025 – январь 2026
  - Ускорил запрос поиска адресов с 3 минут до менее 5 секунд на район за счёт отсечения лишних столбцов, материализации CTE и индексации по районам.
  - Автоматизировал сбор и структурирование около 3 900 объявлений о жилых комплексах в 59 городах Казахстана (krisha.kz, korter.kz), геокодировал адреса и провёл EDA, чтобы найти географические кластеры для возможного расширения услуг.
  - Очистил, проверил и привёл к единому формату более 50 000 адресных записей: разбил исходные строки на тип улицы, название и номер дома, удалил дубликаты и исправил неоднородное форматирование.
- projectsHeading: Проекты
- project: InVision U — AI-система оценки кандидатов — Decentrathon 5.0, трек AI inDrive, апрель 2026
  - role: Команда из 4 человек. Я отвечал за AI-часть.
  - text: Система, которая помогает приёмной комиссии программы InVision U от inDrive находить кандидатов по потенциалу роста, а не только по оценкам. Модель XGBoost даёт рекомендацию, значения SHAP её объясняют, а отдельный аудит справедливости проверяет, нет ли перекоса по городу и типу школы. Окончательное решение всегда принимают люди.
  - tags: Python · XGBoost · scikit-learn · SHAP · FastAPI · React
  - link: Открыть на GitHub → https://github.com/Ilyas-aitkhozha/Indrive-AI
- certHeading: Курсы и сертификаты
- cert: «Аналитика данных: продвинутый Microsoft Excel, SQL, Python и Power BI» — DataGroup Qazaqstan — январь – июль 2026, 174 академических часа

### Beyond
- label: 03 / Вне учёбы
- heading: Вне учёбы
- hobbiesHeading: Хобби
- hobbies: Футбол | Видеоигры
- activitiesHeading: Внеучебная деятельность
- activities: Хакатоны — Decentrathon 5.0 (трек AI inDrive, 2026), где я отвечал за AI-часть командного проекта.
- plansHeading: Планы на будущее
- plans: Я хочу стать Data Scientist. Ближайшие шаги — окончить КБТУ, глубже изучить машинное обучение и статистику и сделать больше проектов на реальных данных.

### Contact
- label: 04 / Контакты
- heading: Контакты
- intro: Проще всего связаться со мной в Telegram или по почте.
- links: Telegram — @Tsukiakar1 → https://t.me/Tsukiakar1 | Почта — Написать мне → mailto:tsuk111akari@gmail.com | GitHub — Ilyas-aitkhozha → https://github.com/Ilyas-aitkhozha
- form: heading "Написать сообщение" | name "Ваше имя" | message "Сообщение" | submit "Открыть в почтовом приложении" | hint "Кнопка открывает ваше почтовое приложение. Сайт не отправляет и не хранит ваше сообщение."
- errors: name "Введите ваше имя." | message "Сообщение должно содержать не менее 10 символов."
- mailSubject: Сообщение с сайта
- privacyHeading: Конфиденциальность
- privacy: Сайт не использует cookies, аналитику и трекеры и не хранит никаких данных. Форма только открывает ваше почтовое приложение. Я публикую только то, чем сам решил поделиться: без номера телефона, адреса и оценок.

### NotFound
- heading: Страница не найдена
- link: На главную

## kk
- nav: Басты бет | Білім | Тәжірибе | Оқудан тыс | Байланыс
- langLabel: Тіл
- skip: Мазмұнға өту
- menuOpen: Мәзірді ашу / menuClose: Мәзірді жабу
- footer: © 2026 Ильяс Айтхожа · Құпиялылық
- noscript: Сайт жұмыс істеуі үшін JavaScript қажет.
- meta.description: Ильяс Айтхожаның жеке сайты — ҚБТУ-дің «Ақпараттық жүйелер» бағытының студенті және болашақ Data Scientist.
- titles: Басты бет | Білім | Тәжірибе және жобалар | Оқудан тыс | Байланыс | Бет табылмады

### Home
- label: Ақпараттық жүйелер · ҚБТУ
- name: Ильяс / Айтхожа
- role: 3-курс студенті. Болашақ Data Scientist.
- intro: Мен Алматыдағы Қазақстан-Британ техникалық университетінде «Ақпараттық жүйелер» бағыты бойынша оқимын және деректермен жұмыс істеймін: SQL, Python және машиналық оқыту. «Қазақтелеком» компаниясында Expert Data Miner болып жұмыс істедім, ал Decentrathon 5.0 хакатонында үміткерлерді бағалау жүйесінің AI бөлігін жасадым.
- buttons: Тәжірибені көру | Байланысу
- facts: Қазір — ҚБТУ, 3-курс | Соңғы жұмыс — «Қазақтелеком» | Бағыт — ML, статистика, SQL
- photoAlt: Ильяс Айтхожа саябақта, қою көк жейде киген

### Education
- label: 01 / Білім
- heading: Білім
- university: Қазақстан-Британ техникалық университеті (ҚБТУ), Алматы — Ақпараттық технологиялар және инженерия мектебі (SITE) — Бакалавриат: «Ақпараттық жүйелер» — 3-курс (2024 – қазіргі уақытқа дейін)
- school: Бұрынғы мектеп — № 5 гимназия, Астана
- subjectsHeading: Өтілген пәндер
- subjects:
  - Introduction to Machine Learning — Мұғаліммен және мұғалімсіз оқыту: регрессия, жіктеу, кластерлеу және модель сапасын бағалау.
  - Object-Oriented Programming and Design — Кластар, мұрагерлік, полиморфизм және оңай өзгертуге болатын кодты жобалау принциптері.
  - IT Infrastructure and Computer Networks — Желі модельдері, TCP/IP, IP-адрестеу және маршрутизация, IT жүйелерінің жұмысын қамтамасыз ететін сервистер.
  - Advanced Statistics — Ықтималдық үлестірімдері, гипотезаларды тексеру және деректерден қорытынды жасауға арналған регрессиялық талдау.

### Experience
- label: 02 / Тәжірибе және жобалар
- heading: Тәжірибе және жобалар
- workHeading: Жұмыс тәжірибесі
- job: Expert Data Miner — «Қазақтелеком» — 2025 жылғы қазан – 2026 жылғы қаңтар
  - Артық бағандарды алып тастау, CTE материализациясы және аудандар бойынша индекстеу арқылы мекенжай іздеу сұрауын бір ауданға 3 минуттан 5 секундқа дейін жылдамдаттым.
  - Қазақстанның 59 қаласындағы шамамен 3 900 тұрғын үй кешені туралы хабарландыруды (krisha.kz, korter.kz) жинау мен құрылымдауды автоматтандырдым, мекенжайларды геокодтап, қызметті кеңейтуге болатын географиялық кластерлерді табу үшін EDA жүргіздім.
  - 50 000-нан астам мекенжай жазбасын тазалап, тексеріп, бірыңғай форматқа келтірдім: бастапқы жолдарды көше түрі, атауы және үй нөмірі өрістеріне бөлдім, қайталанатын жазбаларды жойып, әртүрлі форматтауды түзедім.
- projectsHeading: Жобалар
- project: InVision U — үміткерлерді бағалайтын AI жүйесі — Decentrathon 5.0, AI inDrive трегі, 2026 жылғы сәуір
  - role: 4 адамнан тұратын команда. Мен AI бөліміне жауап бердім.
  - text: inDrive-тың InVision U бағдарламасының қабылдау комиссиясына үміткерлерді тек бағасы бойынша емес, даму әлеуеті бойынша табуға көмектесетін жүйе. XGBoost моделі ұсыныс береді, SHAP мәндері оны түсіндіреді, ал жеке әділдік аудиті қала мен мектеп түрі бойынша біржақтылықтың жоқтығын тексереді. Соңғы шешімді әрқашан адамдар қабылдайды.
  - tags: Python · XGBoost · scikit-learn · SHAP · FastAPI · React
  - link: GitHub-та ашу → https://github.com/Ilyas-aitkhozha/Indrive-AI
- certHeading: Курстар мен сертификаттар
- cert: «Деректер аналитикасы: Microsoft Excel (кеңейтілген деңгей), SQL, Python және Power BI» — DataGroup Qazaqstan — 2026 жылғы қаңтар – шілде, 174 академиялық сағат

### Beyond
- label: 03 / Оқудан тыс
- heading: Оқудан тыс
- hobbiesHeading: Хоббилер
- hobbies: Футбол | Бейне ойындар
- activitiesHeading: Сабақтан тыс іс-шаралар
- activities: Хакатондар — Decentrathon 5.0 (AI inDrive трегі, 2026), онда командалық жобаның AI бөліміне жауап бердім.
- plansHeading: Болашақ жоспарлар
- plans: Мен Data Scientist болғым келеді. Алдағы қадамдарым — ҚБТУ-ді бітіру, машиналық оқыту мен статистиканы тереңірек меңгеру және нақты деректермен көбірек жоба жасау.

### Contact
- label: 04 / Байланыс
- heading: Байланыс
- intro: Маған Telegram немесе электрондық пошта арқылы хабарласқан ыңғайлы.
- links: Telegram — @Tsukiakar1 → https://t.me/Tsukiakar1 | Пошта — Маған жазу → mailto:tsuk111akari@gmail.com | GitHub — Ilyas-aitkhozha → https://github.com/Ilyas-aitkhozha
- form: heading "Хабарлама жіберу" | name "Атыңыз" | message "Хабарлама" | submit "Пошта қолданбасында ашу" | hint "Батырма сіздің пошта қолданбаңызды ашады. Сайт хабарламаңызды жібермейді және сақтамайды."
- errors: name "Атыңызды енгізіңіз." | message "Хабарлама кемінде 10 таңбадан тұруы керек."
- mailSubject: Сайттан келген хабарлама
- privacyHeading: Құпиялылық
- privacy: Бұл сайт cookie файлдарын, аналитиканы және трекерлерді қолданбайды және ешқандай дерек сақтамайды. Байланыс формасы тек сіздің пошта қолданбаңызды ашады. Мен өзім бөлісуге шешкен ақпаратты ғана жариялаймын: телефон нөмірі, мекенжай және бағалар жоқ.

### NotFound
- heading: Бет табылмады
- link: Басты бетке оралу
