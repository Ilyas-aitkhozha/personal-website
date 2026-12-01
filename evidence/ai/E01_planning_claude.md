# E01 - Planning: assignment analysis, requirements and design (Claude)

- Purpose: planning (T1-T3) before any code was generated
- Tool: Claude (claude.ai project chat, model Claude Opus 5.5)
- Date: 28 November 2026, 17:03 - 18:35 (Asia/Qyzylorda)
- Chat: https://claude.ai/chat/ecdeb758-7dfb-4600-83a1-533d52fc2fa0 (private; the turns below are copied from it)
- Context given: the assignment PDF "Lesson 14 - Software Engineering - TSIS 01" (54 slides), later the author's facts (major, subjects, project README, CV lines, certificate, photo)

## Exchange 1a - understanding the assignment

### Exact prompt (author, Russian; attached: the assignment PDF)
```
что тут надо делать обьясни
```
(English: "explain what needs to be done here")

### Complete response (Claude, Russian, verbatim)
Я прочитал все 54 слайда. Это TSIS #01, большая самостоятельная работа. Нужно сделать **личный сайт о себе** через vibe-coding (сайт генерирует ИИ, например Bolt.new), опубликовать его бесплатно на **InfinityFree** по HTTPS и задокументировать весь путь как инженерный проект: требования → дизайн → код → тесты → ревью → запуск.

**Дедлайн: 6 декабря 2026, 23:59:59.** Сейчас 28 ноября, осталось чуть больше 8 дней. Пересдачи не будет, а работу в неправильном формате не примут даже полностью сделанной.

Что должно быть на сайте:
- Главная страница: короткое приветствие и заметный переключатель языка.
- Образование: KBTU, специальность, школа, которую ты окончил.
- Пройденные предметы с правдивыми описаниями.
- Хобби, достижения, внеучебная деятельность.
- Проекты (ссылки давай только безопасные; подойдёт Smart Campus), планы на будущее.
- Контакт без лишних личных данных и короткий privacy statement.
- Три языка: казахский, русский, английский. Переведено должно быть всё: меню, кнопки, сообщения об ошибках, `<title>` и meta. Язык переключается с любой страницы.
- Сайт должен нормально работать на телефоне и на компьютере, с alt-текстами и понятной навигацией.

Запрещено: телефон, домашний адрес, оценки, документы, ИИН. Нельзя покупать хостинг, домен или подписку на vibe-платформу. Нельзя копировать чужой сайт: за похожие сайты валят обоих авторов. Логин делать не обязательно. Фальшивый логин без настоящей защиты баллов не даёт, поэтому я бы его не делал.

8 оцениваемых задач:
| # | Что нужно |
|---|---|
| T1 | Требования: аудитория, scope, риски. ≥8 FR, ≥6 NFR, ≥6 user stories с Given/When/Then, backlog, 2 итерации |
| T2 | Инвентарь контента на 3 языках, источник каждой картинки, классификация данных (public/private/omitted), оценка рисков приватности и этики |
| T3 | Sitemap, wireframes (desktop и mobile), use-case или sequence диаграмма и component или class диаграмма в PlantUML/Mermaid, архитектура, 2 дизайн-решения с trade-offs |
| T4 | Генерация в vibe-платформе. Точный первый промпт и первый результат нужно сохранить. Репозиторий с нормальными коммитами, README.md, AGENTS.md, очистка от мусора |
| T5 | Проверенные переводы, `lang`, UTF-8, казахские буквы на живом сайте |
| T6 | Traceability-таблица AC → тест, ≥12 тестов, автоматические проверки, тест с живым человеком, проверка безопасности |
| T7 | ≥6 сохранённых обменов с ИИ. ИИ-агент делает ревью кода: 3 совета принять, 1 исправить, 1 отклонить, с доказательствами |
| T8 | Деплой на InfinityFree, тег релиза, скриншоты, рефлексия на 400–600 слов |

Что сдаётся (5 файлов): `01_Report.pdf`; `02_Source` (ссылка на GitHub и на проект в Bolt); `03_AI_Evidence.pdf`; `04_Demo.txt`; `05_presentation.pptx`. Ещё есть 5 контрольных точек с преподавателем: требования, дизайн, прототип, качество, запуск. Изменения после каждой надо записывать, это входит в T1.

(The rest of the answer listed what Claude would do - T1-T3 documents, the first Bolt prompt, cleanup, tests, review and the submission files - and asked the author for: major, year, school, 4-6 subjects, hobbies, achievements, projects, plans, contacts, photo and a design reference; then to create the InfinityFree and Bolt accounts.)

### Evaluation by the author
- Correct and complete summary of the 8 tasks and 5 deliverables; checked against slides 17-35 and 43-45.
- The suggestion to show "Smart Campus" as a project was not used (the hackathon project was chosen instead).
- The suggested e-mail recipient for the submission was a guess based on earlier assignments; the PDF does not name one, so it has to be confirmed with the teacher.

## Exchange 1b - content clarification (4 short turns)
The author sent his facts (major, subjects, hackathon README, CV lines, DataGroup certificate, hobbies). Claude:
- asked for the previous school, pointing to slides 10 and 34 where it is required (the author first thought it was not required);
- asked whether the hackathon was a team project and what the author's role was, because "gave a solution to inDrive" could be read as "the solution was adopted" (answer: team of 4, the author did the AI part);
- decided **not** to publish the certificate scan (number, QR code, patronymic; the brief forbids documents) and the model metrics from the hackathon README (computed on synthetic data).

## Exchange 1c - requirements and design package

### Exact prompt (author)
```
гимназия 5 астана
```
(the last missing fact; the package had been announced in the previous turn)

### Response (Claude)
Produced, before any code existed:
- `docs/01_requirements.md` - audience, goals, scope, constraints, exclusions, 6 risks, 12 FR, 9 NFR, 8 user stories with 14 Given/When/Then acceptance criteria, prioritized backlog of 12 items in 2 iterations, checkpoint change log;
- `docs/02_content_privacy.md` - content inventory, classification public/private/omitted, privacy and ethics risk assessment, contact method;
- `docs/03_design.md` - sitemap, desktop and mobile wireframes, architecture, language-switching and storage approach, 4 design decisions with trade-offs, licenses;
- `diagrams/sitemap.mmd`, `diagrams/sequence_language_switch.mmd`, `diagrams/component_diagram.mmd` (Mermaid);
- `prompts/01_initial_prompt.md` - the first Bolt prompt with the full site text in 3 languages.

### Evaluation by the author
| Point | Decision |
|---|---|
| Counts required by T1 (>=8 FR, >=6 NFR, >=6 stories) | Met: 12 / 9 / 8 |
| Texts on my behalf (subject descriptions, plans) | Checked; subject descriptions describe the course content in general terms |
| Kazakh text | Reviewed later (translation review, `docs/06_translation_review.md`): 9 problems found and fixed |
| Architecture (React SPA) | Accepted; trade-offs DD-01..DD-04 recorded. Later the hosting part was corrected after the review E07 (real 404 status, security headers) |
