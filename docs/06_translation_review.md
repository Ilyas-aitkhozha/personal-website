# T5. Translation review (KK / RU / EN)

Method: all 105 text keys of `src/content/{kk,ru,en}.ts` were dumped side by side (script in the commit message history, output in `evidence/translation_review/content_before.txt`) and compared line by line for completeness, meaning and terminology. Date: 29 November 2026.

## Completeness
- All keys exist in all three languages (enforced by the `SiteContent` TypeScript type; the build fails otherwise).
- Kept in Latin script on purpose in every language: brand and product names (Kazakhtelecom job title "Expert Data Miner", Decentrathon, InVision U, inDrive, XGBoost, SHAP, SQL, Python, GitHub, Telegram), the profession "Data Scientist" (commonly used untranslated in RU/KK IT texts), the contact handles and the logo "IA.".

## Problems found and fixed
| # | Lang | Problem | Before | After |
|---|---|---|---|---|
| TR-01 | RU, KK | Subject titles were left in English on the Russian and Kazakh pages (untranslated text = incomplete requirement) | Introduction to Machine Learning, ... | RU: Введение в машинное обучение, Объектно-ориентированное программирование и проектирование, ИТ-инфраструктура и компьютерные сети, Продвинутая статистика; KK: Машиналық оқытуға кіріспе, Объектіге бағытталған бағдарламалау және жобалау, IT инфрақұрылымы және компьютерлік желілер, Тереңдетілген статистика |
| TR-02 | RU, KK | Page title (browser tab) ended with the Latin "Ilyas Aitkhozha" on Russian and Kazakh pages | Білім — Ilyas Aitkhozha | Білім — Ильяс Айтхожа (name taken from the content file of the page language) |
| TR-03 | KK | "Supervised / unsupervised learning" translated literally as learning "with / without a teacher" | Мұғаліммен және мұғалімсіз оқыту | Бақыланатын және бақыланбайтын оқыту |
| TR-04 | KK | Meaning lost: EN says "under 5 seconds", KK said "to 5 seconds" | 3 минуттан 5 секундқа дейін | 3 минуттан 5 секундтан азға дейін |
| TR-05 | RU | Ungrammatical comparison | до менее 5 секунд | до менее чем 5 секунд |
| TR-06 | KK | Vowel harmony of the suffix after the abbreviation ҚБТУ (read with the back vowel "у") | ҚБТУ-дің, ҚБТУ-ді | ҚБТУ-дың, ҚБТУ-ды |
| TR-07 | KK | Photo alt text said "shirt" (жейде), the photo shows a sweatshirt | қою көк жейде киген | қою көк свитшот киген |
| TR-08 | RU | "Last role" translated literally | Последняя роль — «Казахтелеком» | Последнее место работы — «Казахтелеком» |
| TR-09 | RU | Unclear abbreviation in the Education kicker | КБТУ / 2024 — н. в. | КБТУ / 2024 — сейчас |

## Glossary (consistent terms)
| EN | RU | KK |
|---|---|---|
| Information Systems | Информационные системы | Ақпараттық жүйелер |
| Experience & Projects | Опыт и проекты | Тәжірибе және жобалар |
| Beyond Study | Вне учёбы | Оқудан тыс |
| Contact | Контакты | Байланыс |
| Privacy | Конфиденциальность | Құпиялылық |
| 3rd year | 3 курс | 3-курс |
| hackathon | хакатон | хакатон |

## To be confirmed by the author (native-speaker check)
The author must read every Kazakh and Russian page on the deployed site and confirm or correct the texts, in particular TR-01 (official Kazakh/Russian names of the subjects, if KBTU uses different ones), TR-03, TR-06 and TR-07.
