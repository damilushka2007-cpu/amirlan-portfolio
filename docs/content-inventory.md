# Three-language content inventory

**Status** Draft public copy for Amirlan’s review. The inventory records proposed wording and provenance, with no assets cleared for upload by this document.

## Locale conventions

Use `kk`, `ru`, and `en`. The proposed routes are `/`, `/ru/`, and `/en/`. Keep content keys and section fragments stable in all versions. Display language choices in their own language. Keep **Amirlan Akhmetzhan** as supplied in all three versions until Amirlan confirms any localized spelling. Use local-language KBTU abbreviations with the name spelled out in Education.

## Navigation and accessibility text

| Key | Placement or target | Kazakh (`kk`) | Russian (`ru`) | English (`en`) |
| --- | --- | --- | --- | --- |
| CI-01 | Home link, `#home` | Басты бет | Главная | Home |
| CI-02 | About link, `#about` | Мен туралы | Обо мне | About |
| CI-03 | Education link, `#education` | Білім | Образование | Education |
| CI-04 | Projects link, `#projects` | Жобалар | Проекты | Projects |
| CI-05 | Future Plans link, `#future` | Болашақ жоспарлар | Планы на будущее | Future Plans |
| CI-06 | Contact link, `#contact` | Байланыс | Контакты | Contact |
| CI-07 | Primary navigation label | Негізгі навигация | Основная навигация | Main navigation |
| CI-08 | Language selector label | Сайт тілі | Язык сайта | Site language |
| CI-09 | Language link labels in display order | Қазақша / Русский / English | Қазақша / Русский / English | Қазақша / Русский / English |
| CI-10 | Skip link, `#main-content` | Негізгі мазмұнға өту | Перейти к основному содержанию | Skip to main content |
| CI-11 | Hero project link, `#projects` | Жобаларды көру | Посмотреть проекты | View projects |
| CI-12 | Privacy statement heading | Құпиялық | Конфиденциальность | Privacy |
| CI-13 | Hero portrait alt text | Amirlan Akhmetzhan портреті | Портрет Amirlan Akhmetzhan | Portrait of Amirlan Akhmetzhan |

Expose the active locale programmatically, and label the language links with their own language tags for pronunciation. The proposal uses visible section links at all viewport widths. If the design adds a menu toggle or a site-authored error or status message, give each new string a three-locale key before implementation. The current links-only contact scope needs no form validation strings.

## Identity, education, and activities

| Key | Placement | Kazakh (`kk`) | Russian (`ru`) | English (`en`) |
| --- | --- | --- | --- | --- |
| CI-14 | Home heading | Amirlan Akhmetzhan | Amirlan Akhmetzhan | Amirlan Akhmetzhan |
| CI-15 | Introduction | Мен ҚБТУ-да «Ақпараттық жүйелер» мамандығы бойынша 2-курста оқимын. | Я учусь на втором курсе КБТУ по специальности «Информационные системы». | I’m a second-year Information Systems student at KBTU. |
| CI-16 | University and major | Қазақстан-Британ техникалық университеті (ҚБТУ), «Ақпараттық жүйелер», 2-курс. | Казахстанско-Британский технический университет (КБТУ), «Информационные системы», второй курс. | Kazakh-British Technical University (KBTU), Information Systems, second year. |
| CI-17 | Previous education | Бұған дейін № 92 мектеп-лицейінде оқыдым. | Ранее я учился в школе-лицее № 92. | I previously studied at School-Lyceum No. 92. |
| CI-18 | Hobbies label, `#hobbies` | Қызығушылықтар | Увлечения | Hobbies |
| CI-19 | Interests list | Баскетбол, кітап оқу және вайб-кодинг. | Баскетбол, чтение книг и вайб-кодинг. | Basketball, reading books, and vibe coding. |
| CI-20 | Achievements label, `#achievements` | Жетістіктер | Достижения | Achievements |
| CI-21 | Hackathon result | Хакатонда бірінші орын. | Первое место на хакатоне. | First place in a hackathon. |
| CI-22 | Environmental competition result | Экологиялық жобалар байқауында үшінші орын. | Третье место на конкурсе экологических проектов. | Third place in an environmental project competition. |
| CI-44 | Extracurricular activities heading, `#activities` | Оқудан тыс іс-шаралар | Внеучебная деятельность | Extracurricular activities |
| CI-45 | Extracurricular activity | Хакатонға қатысу | Участие в хакатоне | Hackathon participation |
| CI-46 | Extracurricular activity | Экологиялық жобалар байқауына қатысу | Участие в конкурсе экологических проектов | Environmental project competition participation |
| CI-47 | Previous education timeline label | Бұрынғы оқу орны | Предыдущее образование | Previous education |
| CI-57 | Hackathon card placement | Бірінші орын | Первое место | First place |
| CI-58 | Hackathon card event type | Хакатон | Хакатон | Hackathon |
| CI-59 | Environmental project card placement | Үшінші орын | Третье место | Third place |
| CI-60 | Environmental project card event type | Экологиялық жобалар байқауы | Конкурс экологических проектов | Environmental project competition |
| CI-61 | Current education timeline heading | Қазақстан-Британ техникалық университеті (ҚБТУ) | Казахстанско-Британский технический университет (КБТУ) | Kazakh-British Technical University (KBTU) |
| CI-62 | Current education timeline detail | «Ақпараттық жүйелер» мамандығы, 2-курс | «Информационные системы», второй курс | Information Systems, second year |
| CI-63 | Previous education timeline heading | № 92 мектеп-лицейі | Школа-лицей № 92 | School-Lyceum No. 92 |

Source for CI-14–CI-22 is Amirlan’s project brief. The hackathon and environmental competition represent the supplied extracurricular activities. Use the stated placements, with event names, dates, and certificates omitted.

## Selected academic subjects and skills

| Key | Placement or evidence | Kazakh (`kk`) | Russian (`ru`) | English (`en`) |
| --- | --- | --- | --- | --- |
| CI-48 | Subjects heading, `#subjects` | Таңдаулы оқу бағыттары | Избранные учебные направления | Selected learning areas |
| CI-49 | Subjects introduction | Оқу жобалары арқылы қарастырған бағыттарым. | Темы, изученные в рамках учебных проектов. | Learning areas explored through academic projects. |
| CI-50 | Subject area, Smart Campus and Gym Booking | Ақпараттық жүйелерді жобалау | Проектирование информационных систем | Information systems design |
| CI-51 | Subject area, Expense Tracker | Деректерді ұйымдастыру және есепке алу | Организация и учёт данных | Data organization and tracking |
| CI-52 | Subject area, Botai and ALEM | Интерактивті дизайн және прототиптеу | Интерактивный дизайн и прототипирование | Interactive design and prototyping |
| CI-53 | Skills heading, `#skills` | Дағдылар | Навыки | Skills |
| CI-54 | Skill area, Smart Campus and Gym Booking | Пайдаланушы әрекеттерінің ретін жобалау | Проектирование пользовательских сценариев | Designing user flows |
| CI-55 | Skill area, Expense Tracker | Деректерді ұйымдастыру | Организация данных | Organizing data |
| CI-56 | Skill area, Botai and ALEM | Интерактивті прототиптеу | Интерактивное прототипирование | Interactive prototyping |

Use the evidence column to review wording against the five project entries. These are proposed learning and skill labels based on project topics. Amirlan verifies the wording and supporting work before publication. Reuse CI-11 for the link to Projects.

## Selected learning portfolio

| Key | Placement | Kazakh (`kk`) | Russian (`ru`) | English (`en`) |
| --- | --- | --- | --- | --- |
| CI-23 | Project introduction | Таңдаулы оқу жобаларым. | Мои избранные учебные проекты. | Selected academic projects. |
| CI-24 | Project title | Кампустағы бос аудиторияларды тексеру | Проверка доступности аудиторий кампуса | Smart Campus Room Availability Checker |
| CI-25 | Project summary | Кампуста қай аудитория бос екенін тексеруге арналған құрал. | Инструмент для проверки, какие аудитории кампуса свободны. | A tool for checking which campus rooms are available. |
| CI-26 | Project title | Спортзалдағы жаттығуларды брондау жүйесі | Система бронирования занятий в спортзале | Gym Booking System |
| CI-27 | Project summary | Спортзалдағы жаттығуға орын брондауға арналған оқу жобасы. | Учебный проект для бронирования мест на занятиях в спортзале. | An academic project for booking places in gym sessions. |
| CI-28 | Project title | Шығындарды есепке алу құралы | Трекер расходов | Expense Tracker |
| CI-29 | Project summary | Шығындарды тіркеуге және қадағалауға арналған құрал. | Инструмент для записи и отслеживания расходов. | A tool for recording and tracking expenses. |
| CI-30 | Project title | Ботайға 3D виртуалды саяхат | Виртуальный 3D-тур по Ботаю | Botai 3D Virtual Tour |
| CI-31 | Project summary | Ботай археологиялық ескерткішімен таныстыратын виртуалды 3D саяхат. | Виртуальный 3D-тур, знакомящий с археологическим памятником Ботай. | A virtual 3D tour introducing the Botai archaeological site. |
| CI-32 | Project title | ALEM смартфонының тұжырымдамасы | Концепция смартфона ALEM | ALEM Smartphone Concept |
| CI-33 | Project summary | ALEM смартфонының тұжырымдамасын таныстыратын оқу жобасы. | Учебный проект, представляющий концепцию смартфона ALEM. | An academic project presenting a concept for the ALEM smartphone. |

Project titles and their inclusion come from Amirlan’s brief. The descriptions are purpose-level drafts for owner verification. No individual role, grade, stack, measured result, release status, screenshot, or project-specific URL has been asserted for publication.

## Career, contact, and privacy

| Key | Placement | Kazakh (`kk`) | Russian (`ru`) | English (`en`) |
| --- | --- | --- | --- | --- |
| CI-34 | Career goal | Мақсатым — жасанды интеллект жүйелерін әзірлеуші болу. | Моя цель — стать разработчиком систем искусственного интеллекта. | My goal is to become an AI Developer. |
| CI-35 | Contact introduction | Кәсіби мәселелер бойынша маған LinkedIn арқылы хабарласа аласыз. | По профессиональным вопросам со мной можно связаться через LinkedIn. | For professional enquiries, contact me on LinkedIn. |
| CI-36 | GitHub link label | GitHub жобаларым | Мои проекты на GitHub | My GitHub projects |
| CI-37 | LinkedIn link label | LinkedIn профилім | Мой профиль в LinkedIn | My LinkedIn profile |
| CI-64 | Telegram contact link label | Telegram арқылы жазу | Написать в Telegram | Message on Telegram |
| CI-38 | Short privacy statement, `#privacy` | JavaScript пен браузердің жергілікті жады қолжетімді болса, сайт таңдаған тіліңізді осы браузерде сақтайды. Әйтпесе тілді ауыстыра аласыз, бірақ таңдауыңыз келесі кіргенде сақталмайды. Сайт аналитика жүргізбейді, cookie файлдарын өзі орнатпайды және байланыс нысанын пайдаланбайды. Хостинг провайдері мен сілтемелер арқылы ашылатын сервистер техникалық деректерді өз ережелеріне сай өңдеуі мүмкін. | Если JavaScript и локальное хранилище браузера доступны, сайт сохраняет выбранный язык в этом браузере. Иначе язык можно переключить, но выбор не сохранится для следующих посещений. Сайт не использует собственную аналитику, не устанавливает свои файлы cookie, и на нём нет формы обратной связи. Хостинг-провайдер и сервисы по ссылкам могут обрабатывать технические данные по своим правилам. | If JavaScript and browser storage are available, the site saves your language choice in this browser. Otherwise, you can still switch languages, and the site cannot remember your selection for later visits. This portfolio uses no site-managed analytics, cookies, or contact forms. The hosting provider and linked services may process technical data under their own policies. |

The career goal and profile links come from Amirlan’s brief. Check the draft privacy statement against the implemented network and storage behavior before release.

## Page metadata

| Key | Field | Kazakh (`kk`) | Russian (`ru`) | English (`en`) |
| --- | --- | --- | --- | --- |
| CI-39 | Document language | `kk` | `ru` | `en` |
| CI-40 | Page title | Amirlan Akhmetzhan — Портфолио | Amirlan Akhmetzhan — Портфолио | Amirlan Akhmetzhan — Portfolio |
| CI-41 | Meta description | ҚБТУ-да ақпараттық жүйелер мамандығы бойынша оқитын 2-курс студенті Amirlan Akhmetzhan-ның портфолиосы. Оқу жобалары, жетістіктері және кәсіби мақсаты. | Портфолио Amirlan Akhmetzhan, студента второго курса КБТУ по специальности «Информационные системы». Учебные проекты, достижения и карьерная цель. | Portfolio of Amirlan Akhmetzhan, a second-year Information Systems student at KBTU. Academic projects, achievements, and career goal. |
| CI-42 | Canonical path on the verified host | `/` | `/ru/` | `/en/` |
| CI-43 | Encoding | UTF-8 | UTF-8 | UTF-8 |

Each locale will publish reciprocal HTTPS alternatives for all three languages and `x-default` pointing to `/`. Use the real verified HTTPS origin when available. Avoid adding English fallback text to missing translations. Review meaningful metadata, navigation, content, and accessibility text with Amirlan and inspect Kazakh and Cyrillic glyphs after deployment.

## Asset and external-source register

| ID | Item | Source and owner or rights holder | Publication decision |
| --- | --- | --- | --- |
| AS-01 | Portrait | Amirlan supplied his portrait, confirmed the necessary image rights or permission, and approved its use on the portfolio website and public GitHub distribution of the derivatives and portfolio screenshots. | The metadata-checked 360 and 720 pixel WebP derivatives and portfolio screenshots may be published in the project repository. The original remains private. |
| AS-02 | GitHub profile (CI-36) | Amirlan supplied his profile on GitHub. | Public candidate. Verify the exact destination and public visibility. [GitHub profile](https://github.com/damilushka2007-cpu) |
| AS-03 | LinkedIn profile (CI-37) | Amirlan supplied his profile on LinkedIn. | Public candidate and intended contact route. Verify the exact destination and public visibility. [LinkedIn profile](https://www.linkedin.com/in/akhmetzhan-amirlan-20152a452) |
| AS-04 | Project screenshots, media, repository links, or demo URLs | No project-specific media or URLs supplied for this portfolio. Sources, rights holders, and any collaborators are to be documented per item if proposed. | The baseline uses text entries. Add only cleared items with a working public destination if applicable. |
| AS-05 | Achievement certificates or documents | None supplied. Record provenance privately if authentic evidence is later provided. | Omitted from the public site. |
| AS-06 | Icons, fonts, and decorative visuals | The implementation uses original CSS illustrations, a text monogram, and system fonts. | The illustrations ship as decorative styling. For any external asset added later, record its exact source, creator, license or permission, and attribution. |
| AS-07 | Telegram contact link (CI-64) | Amirlan supplied a public Telegram username for contact. | Public. The signed-out preview displayed the supplied username and no personal phone number. [Telegram contact](https://t.me/Damilushka2007) |

CI-65 and AS-08 are retired because the former contact URL contained a personal phone number.

See [privacy.md](privacy.md) for classification and publication decisions. Assignment content and localization rules appear in the TSIS #01 brief, pp. 20–21, 26–27, and 34–35.
