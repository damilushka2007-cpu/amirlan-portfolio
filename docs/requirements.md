# Requirements baseline

**Project** amirlan-portfolio  
**Assignment** TSIS #01, Vibe-Coded Personal Website  
**Owner** Amirlan Akhmetzhan  
**Status** Draft for Checkpoint 01 review. T3 design refinements are proposed for Checkpoint 02.

## Audience and goals

| Audience | Goal |
| --- | --- |
| Course teacher | Identify the student and the academic work, then trace scope and behavior to reviewable evidence. |
| Internship recruiters and technical peers | Understand Amirlan’s background, browse five academic projects, and find his professional profiles. |
| Classmates and other visitors | Read the portfolio in Kazakh, Russian, or English and navigate with touch, a keyboard, or assistive technology. |
| Amirlan, as site owner and maintainer | Present accurate work, control personal disclosures, and update the portfolio using a free static hosting setup. |

## Scope and constraints

- **Current stage** covers the requirements and Agile plan (T1), content and privacy (T2), the [proposed design and UML](design.md) (T3), and preliminary traceability for T6. Implementation, product testing, hosting setup, publication, and submission are future work.
- **Website scope** covers an introduction, education, hobbies, extracurricular participation and achievements, a selected learning portfolio, the AI Developer career goal, professional links, and a short privacy statement. The five academic projects support selected subject areas and skills. Official course titles, grades, and completion records remain outside the current scope.
- **Visual direction** uses an original dark navy layout, restrained purple accents, generous spacing, and brief transitions. Use a text-only introduction until portrait publication is approved. Include an education timeline and text-first achievement and project cards.
- **Technical boundary** is semantic HTML5, CSS3, and vanilla JavaScript served over HTTPS on a free InfinityFree subdomain. Use static files, UTF-8, and locally served assets. The project requires zero paid hosting, domains, tools, or subscriptions.
- **Working proposal** uses a single-page portfolio per locale at `/` (Kazakh), `/ru/` (Russian), and `/en/` (English), with shared section IDs. Explicit locale URLs take precedence. A single browser-local preference can restore the chosen language on a fresh bare-root visit. Confirm the design at CP-02.
- **Exclusions** include authentication, databases, server-side app code, a CMS, visitor tracking, a contact form, personal phone numbers, private downloads, additional languages, and embedded versions of the five projects. LinkedIn is the professional contact route, and Telegram uses a public username link. Confirm the form-testing interpretation at CP-01, since T6 names forms in its test categories and the required content allows professional links. See the [test plan](traceability.md).
- **Individual work** remains Amirlan’s responsibility. Use AI assistance with retained evidence and review generated material for originality, accuracy, accessibility, security, and licensing.

## Risks and open decisions

| ID | Risk or decision | Response |
| --- | --- | --- |
| R-01 | Portrait permission, photographer rights, or image provenance may be unresolved. | Use a complete text-only introduction. Keep portrait files private until the [publication gate](privacy.md#portrait-and-asset-publication) is satisfied. |
| R-02 | Award details, project links, and individual contributions are incomplete. | Keep the two supplied placements and title-level project summaries. Add specifics only from evidence and after owner review. |
| R-03 | Locale drift, mistranslation, or broken Cyrillic glyphs may affect one version. | Review the keyed [content inventory](content-inventory.md), then verify each locale and its encoding in a hosted browser. |
| R-04 | Free-host behavior, public URL availability, and HTTPS are unverified for this project. | Verify a supported free subdomain and upload scope in Iteration 2. Test through a real browser and record any provider limitations. |
| R-05 | Dark styling or motion may interfere with reading and navigation. | Check contrast, visible focus, reflow, and reduced motion against NFR-01 through NFR-04. |
| R-06 | The form test category can be interpreted as requiring a form. | Ask the teacher at CP-01 to confirm the links-only contact scope and form-validation applicability. Track any agreed change in the backlog and traceability matrix. |
| R-07 | Teacher feedback and translation review may affect the schedule. | Prioritize the multilingual core, log actual checkpoint decisions, and surface any remaining blocker before launch. |

## Functional requirements

| ID | Requirement |
| --- | --- |
| FR-01 | The home view shall show Amirlan Akhmetzhan’s name and a short introduction identifying him as a second-year Information Systems student at KBTU. |
| FR-02 | The Education section shall identify Kazakh-British Technical University (KBTU), the Information Systems major, and previous study at School-Lyceum No. 92. |
| FR-03 | The About section shall list basketball, reading books, and vibe coding as hobbies, and identify the hackathon and environmental project competition as extracurricular activities with their supplied first- and third-place results respectively. |
| FR-04 | The Projects section shall show five academic project entries with localized titles and concise, owner-reviewed descriptions. It shall include Smart Campus Room Availability Checker, Gym Booking System, Expense Tracker, Botai 3D Virtual Tour, and ALEM Smartphone Concept. Present selected subject areas and skills tied to this work without asserting unsupported course completion or proficiency. |
| FR-05 | The Future Plans section shall present becoming an AI Developer as Amirlan’s career goal. |
| FR-06 | The home view shall display the portrait only after Amirlan’s explicit public-use approval and clearance of the photo rights. The default shall be a complete text-only introduction. The approved image shall have meaningful localized alternative text. |
| FR-07 | The site shall provide section links, a skip-to-main link, and a consistent reading and navigation order on desktop and mobile. Section links shall resolve to their labelled targets, including on direct fragment links. |
| FR-08 | Every main page shall provide a clear selector for Kazakh, Russian, and English, identify the current locale, and link directly to the other locale URLs. With JavaScript enabled, carry a recognized section fragment and save the language on an explicit switch. Restore a valid saved choice on a fresh bare-root visit. Explicit URLs, reload, and history traversal take precedence. Without JavaScript or available storage, the locale links shall still open the corresponding page. |
| FR-09 | All essential content, navigation, control labels, accessibility text, and any site-authored status or error messages shall be complete and equivalent across the three locales. Amirlan shall review the final translations. |
| FR-10 | Each locale page shall declare its correct `lang` value and include its own title and description in the source HTML. The hosted versions shall have self-canonical HTTPS URLs, reciprocal `hreflang` links for `kk`, `ru`, and `en`, and an `x-default` link to the Kazakh home page. |
| FR-11 | The Contact section shall link to the supplied GitHub, LinkedIn, and username-only Telegram destinations using descriptive labels, with LinkedIn identified as the professional contact route. Public pages and links shall omit personal phone numbers. Project-specific external links shall appear only when verified and cleared for publication. |
| FR-12 | The site shall show a short localized privacy statement that matches its data handling. Explain that saving the language choice requires JavaScript and browser storage, and that switching still works without saving it when either is unavailable. Distinguish site practices from the host and linked services. |

## Non-functional requirements

Thresholds below are planned release targets. Record actual results in [traceability.md](traceability.md) during implementation and testing.

| ID | Requirement and verification target |
| --- | --- |
| NFR-01 | **Responsive layout.** At 320, 390, 768, and 1440 CSS pixels wide, each locale shall keep essential content and controls readable and usable without horizontal page scrolling, clipping, or overlap. |
| NFR-02 | **Usability.** From the top of each locale page, reach Projects, Contact, and each alternate language within two activations per task. Use consistent labels, ordering, and a visible active language indicator. Verify the core tasks with at least one participant other than Amirlan. |
| NFR-03 | **Accessibility.** Target WCAG 2.2 Level AA. Use semantic landmarks, a logical heading hierarchy, descriptive links, visible and unobscured keyboard focus, and an unobstructed keyboard path. Meet at least 4.5:1 contrast for normal text and 3:1 for large text and applicable UI visual indicators. Check 200% text resizing and meaningful alternative text for informative images. |
| NFR-04 | **Performance and motion.** Target at most 500 KiB of first-party transferred assets and median LCP at or below 2.5 seconds across three cold-cache mobile-profile loads per locale on the hosted site. Record the browser, throttling settings, and host overhead. Use short, non-blocking transitions (at most 300 ms for authored decorative transitions), and suppress nonessential transitions and smooth scrolling under reduced motion. |
| NFR-05 | **Privacy.** Ship only approved public data. The site application shall store at most one browser-local locale code, written only on an explicit selection. It shall send no preference data, analytics, or visitor submissions, set no cookies, and initiate no third-party requests on load. Check separately for host-generated traffic or browser validation cookies. |
| NFR-06 | **Security and dependability.** Serve the release through a valid HTTPS URL without mixed content. Keep credentials and private material out of the repository and deployment. Use ordinary, direct HTTPS links for external profiles. Unrecognized fragments shall leave the valid locale page usable. Maintain a restorable copy of the reviewed source before launch. |
| NFR-07 | **Maintainability and portability.** Use semantic HTML5, shared CSS, and optional vanilla JavaScript with no package installation, build process, or app server required to serve the release. Keep translated copy keyed in the inventory and separate copy from styling and behavior. Use stable identifiers, document the repository structure, and keep meaningful source commits. |
| NFR-08 | **Compatibility and encoding.** Serve UTF-8 HTML, CSS, and JS. All essential content, section links, and basic language switching shall work with JavaScript disabled locally. Verify current Chrome, Firefox, and Edge on desktop and Safari on iOS and Chrome on Android for the interactive release. Record actual browser versions and any unavailable device coverage. |

Accessibility reference [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/).

## User stories and acceptance criteria

### US-01 — Understand Amirlan’s background

As a recruiter, I want a concise profile so I can understand Amirlan’s studies, interests, activities, and career direction.

| ID | Given | When | Then |
| --- | --- | --- | --- |
| AC-01 | A visitor opens any locale home page. | They read Home and Education. | They see Amirlan Akhmetzhan, second-year Information Systems studies at KBTU, the full university name, and School-Lyceum No. 92. |
| AC-02 | A visitor can reach About and Future Plans. | They read both sections. | They find basketball, reading books, vibe coding, participation in both competitions, first place in the hackathon, third place in the environmental project competition, and the goal of becoming an AI Developer. The placements have no unsupported details. |

### US-02 — Review academic projects

As a teacher, I want to see the selected learning portfolio so I can review the scope of Amirlan’s academic work.

| ID | Given | When | Then |
| --- | --- | --- | --- |
| AC-03 | All three locale pages are available. | The reviewer opens Projects and the selected subject areas and skills in Education in each locale. | All five entries from FR-04 appear exactly once with equivalent localized content. The academic subject areas and skills refer to these projects and carry no unsupported course, grade, or proficiency claim. |
| AC-04 | An entry may lack a cleared public URL. | The reviewer checks the project actions. | Each visible project link matches a verified, publishable destination, and any entry without one remains readable without a placeholder link. |

### US-03 — Browse in a preferred language

As a multilingual visitor, I want to switch languages without losing the context of my visit.

| ID | Given | When | Then |
| --- | --- | --- | --- |
| AC-05 | A visitor is on any locale page, including on a recognized section fragment. | They choose another language, refresh, and use Back. | They land in the chosen locale, keep the matching section when JavaScript is enabled and the fragment was recognized, can refresh the locale directly, and can return through browser history. The active locale is identifiable. |
| AC-06 | The three inventories have been reviewed by Amirlan. | The reviewer compares the visible content and accessibility labels in all locales. | Required content keys have equivalent translations, with no missing keys, placeholder strings, or untranslated interface labels. |
| AC-07 | The site is available over HTTPS. | The reviewer fetches all three locale URLs in a browser and inspects document source. | Each shows the correct `lang`, UTF-8 declaration and readable localized glyphs, localized title and description, self-canonical URL, and complete reciprocal alternates with `x-default`. |
| AC-21 | The visitor explicitly selects a language and revisits the same origin. | They open the fresh bare-root URL, an explicit locale link, or use reload and browser history. | Only a valid saved code restores a language on a fresh bare-root visit. Explicit URLs and history remain authoritative, and missing, blocked, or invalid storage leaves the static links usable. |

### US-04 — Navigate on a phone or by keyboard

As a visitor using a phone or a keyboard, I want to reach every main section and language easily.

| ID | Given | When | Then |
| --- | --- | --- | --- |
| AC-08 | A visitor starts at the top of any locale page. | They use section links, a direct section fragment, or the locale selector. | The intended destinations are reachable, and Projects, Contact, and each alternate language take at most two activations from the top. A manual participant validates the core tasks and any observed difficulty is recorded. |
| AC-09 | The reviewer opens each locale at the widths in NFR-01. | They inspect Home, Projects, Contact, and the navigation. | Text, cards, and controls reflow without horizontal overflow, clipping, or overlap. |
| AC-10 | The reviewer operates the site with a keyboard and tests text resizing. | They use the skip link, section links, locale selector, and contact links. | Focus follows the reading order and remains visible and unobscured. Landmarks, headings, names, contrast, and 200% text resizing meet NFR-03. |

### US-05 — Contact Amirlan through a professional profile

As a recruiter, I want a professional contact route that does not require exchanging personal contact details on the portfolio.

| ID | Given | When | Then |
| --- | --- | --- | --- |
| AC-11 | The visitor reaches Contact in any locale. | They open each profile or messaging link. | All three links use the exact supplied HTTPS destinations. Each label identifies the service, LinkedIn remains the professional contact route, and Telegram exposes only its public username through the website link. No personal phone number appears in the page or its links. |
| AC-12 | The reviewer browses the release and inspects its requests and storage. | They read each privacy statement, switch language, and use the Contact section. | The only site-authored storage is a selected locale code after explicit activation. The site sends no locale preference payload, collects no contact input or analytics, and initiates no third-party requests on load. Host behavior is recorded separately. |

### US-06 — Control portrait publication

As Amirlan, I want to decide whether a portrait appears so I control the release of my image.

| ID | Given | When | Then |
| --- | --- | --- | --- |
| AC-13 | Portrait consent is absent, denied, or withdrawn, or photo rights are unresolved. | The reviewer inspects the release files and opens Home. | No portrait file, link, or request is present, and the text-only introduction displays without an empty image slot. |
| AC-14 | An approved portrait and documented usage rights are available. | The reviewer inspects the release image and loads each locale. | Only the cleared derivative is served, sensitive image metadata is absent, and the image has appropriate localized alternative text. |

### US-07 — Read the site under common browsing constraints

As a visitor with reduced-motion settings or a slower connection, I want an immediately readable portfolio.

| ID | Given | When | Then |
| --- | --- | --- | --- |
| AC-15 | The reviewer can toggle the browser’s reduced-motion preference. | They load the page and navigate with the preference both on and off. | The normal presentation uses short transitions within NFR-04. Reduced motion suppresses nonessential transitions and smooth scrolling, and both modes keep all content available. |
| AC-16 | The reviewer has access to the deployed site and repeatable mobile throttling. | They run the cold-cache loads in NFR-04. | Measured first-party transfer and median LCP meet the targets for each locale. |
| AC-17 | The reviewer has the planned browser coverage and can turn JavaScript off locally. | They load the portfolio, follow a section link, and select a language. | The interactive release works across the recorded browsers, and essential content and direct links remain usable locally with JavaScript off. |

### US-08 — Maintain and verify a safe static release

As the maintainer, I want to serve and inspect a reproducible static release so I can correct problems and show evidence to the teacher.

| ID | Given | When | Then |
| --- | --- | --- | --- |
| AC-18 | A release candidate and its repository documentation exist. | The reviewer serves it from static files and inspects the source, history, and backup. | No packages or build step are needed to serve it. Shared assets, locale content, commands, meaningful commits, and a restorable source copy are identifiable. |
| AC-19 | The candidate has passed its pre-publication review. | The reviewer loads all locale URLs and key navigation paths on the actual InfinityFree subdomain. | HTTPS is valid, essential assets load, no mixed content occurs, no restricted files are shipped, and the public URL works in a normal browser on desktop and mobile. |
| AC-20 | A valid locale URL is open with an unrecognized section fragment. | The visitor follows a valid section link or changes language. | The current page remains readable, no script error interrupts navigation, and subsequent links lead to valid destinations without carrying the unrecognized fragment. |

## Source and status

Assignment brief, *Lesson 14[YV] - AI-driven Software Engineering - TSIS 01.pdf*, pp. 5–13, 17–35, and 43–53. Personal facts and links come from Amirlan’s project brief. See the [backlog](backlog.md#teacher-supervision-checkpoints) for the five checkpoint statuses and the [preliminary matrix](traceability.md) for planned verification.
