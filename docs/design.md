# Software design and UML

**Project** amirlan-portfolio  
**Assignment** TSIS #01, Task T3  
**Status** Proposed design for Checkpoint 02. Teacher review and approval are pending.

## Design artifacts

| File | Purpose |
| --- | --- |
| [sitemap.mmd](design/sitemap.mmd) | Locale entry points, shared section hierarchy, and professional destinations. |
| [desktop-wireframe.svg](design/desktop-wireframe.svg) | Editable desktop layout at 1440 CSS pixels, with the conditional portrait composition. |
| [mobile-wireframe.svg](design/mobile-wireframe.svg) | Editable mobile layout at 390 CSS pixels with the same content and reading order. |
| [sequence.mmd](design/sequence.mmd) | UML sequence for first entry, preference restoration, language switching, and no-script navigation. |
| [component.mmd](design/component.mmd) | UML component dependencies using Mermaid component stereotypes and dependency arrows. |

The SVGs use editable groups, shapes, and text. English labels represent each locale’s equivalent structure. The outlined portrait in each wireframe is a design annotation. The release uses the text-only layout until permission and photo rights are recorded.

## Information architecture

The six primary sections appear in the same order in the navigation and the document. Each localized page contains the full structure below.

| Location | Content | Navigation |
| --- | --- | --- |
| Header and `#main-content` | Site identity, primary menu, visible language choices, and a skip link. | The first focusable item is the skip link. The site identity links to `#home`. |
| `#home` | Name, short introduction, conditional portrait, and Projects link. | The Projects call to action links to `#projects`. |
| `#about` | Hobbies at `#hobbies`, two achievement cards at `#achievements`, and extracurricular participation at `#activities`. | Primary About link. The activities describe the same two competitions without repeating the placements or adding affiliations. |
| `#education` | KBTU and School-Lyceum No. 92 in a current-to-previous timeline. Selected academic subjects at `#subjects` and skills at `#skills` are grouped alongside it. | Primary Education link. All subsections support direct links. |
| `#projects` | Five text-first cards for Smart Campus Room Availability Checker, Gym Booking System, Expense Tracker, Botai 3D Virtual Tour, and ALEM Smartphone Concept. | Primary Projects link. A card has a direct HTTPS project link only when cleared. |
| `#future` | The goal of becoming an AI Developer. | Primary Future Plans link. |
| `#contact` | The supplied LinkedIn profile for professional enquiries, GitHub profile for project work, and approved username-only Telegram link for optional messaging. | Primary Contact link. Use descriptive HTTPS text links in the current tab. Telegram is a user-activated external destination. |
| Footer at `#privacy` | Localized privacy statement covering browser-local preference, the host, and external services. | A Privacy link in the Contact section targets the footer. |

The subject areas and skills are tied to the selected academic projects. The [content inventory](content-inventory.md#selected-academic-subjects-and-skills) contains draft copy and its project basis. Amirlan reviews the wording before release. Formal course titles, completion claims, grades, and skill ratings require evidence and are outside the current content.

## Layout and accessibility

- **Visual hierarchy** uses an original navy background with slightly lighter panels and a muted purple accent. Use a restrained serif for the name and main headings, and a system sans-serif for reading and navigation. Proposed stacks are Georgia, then system serif, and system UI, then Segoe UI and sans-serif. Check the Kazakh and Cyrillic glyphs on target systems and favor the readable sans-serif stack wherever the heading stack has gaps. The design uses no downloaded fonts or icon libraries.
- **Color roles** use `#0B1020` for the canvas, `#151D32` for panels, `#F3F2FA` for text, `#BFC7DD` for secondary text, and `#C4B5FD` for links or filled actions with navy text. Use `#8677BE` for meaningful control outlines and `#D8CCFF` for visible keyboard focus. Underline body links and mark the active locale with shape and `aria-current="page"`. Verify actual contrast, focus, and state combinations in the implemented layout.
- **Desktop** uses a max-width content column, balanced copy and portrait columns, a three-part About layout, a two-part Education layout, and a 3+2 project grid. The same reading order is maintained on mobile. If the portrait is withheld, omit the figure and expand the intro into an intentional single-column block.
- **Mobile** starts with one column and a wrapping, always-visible header. The introduction and action come before the optional portrait. At about 48 rem, a two-column project grid can fit. At about 70 rem, the desktop grids can fit. Confirm breakpoints by content fit for each locale and at 200% text size. Test 320, 390, 768, and 1440 CSS pixels. Avoid fixed text heights and horizontal overflow.
- **Semantics and focus** use a header, labelled primary and language navigation, a main landmark, sections, and a footer. Keep one page `h1`, use `h2` for primary sections and the privacy statement, and use `h3` for subsections and card titles. Use an ordered list for Education and native links and lists for actions or groups. The skip link focuses main content. Give in-page targets visible positions, keep focus unobscured, and target 44 CSS pixel action areas. The header stays in normal document flow.
- **Motion and images** use short CSS link and card transitions around 160–220 ms and smooth fragment scrolling when the user allows motion. Use immediate scrolling and suppress nonessential transitions for `prefers-reduced-motion: reduce`. The first paint contains readable content. If a portrait is approved, use a local optimized derivative with intrinsic dimensions and localized alt text. Reserve its aspect ratio only when it is included. Retain NFR-04’s 500 KiB transfer and 2.5-second median LCP release targets.

Accessibility criteria follow [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/). Reduced-motion behavior follows the [W3C Media Queries specification](https://www.w3.org/TR/mediaqueries-5/#prefers-reduced-motion).

## Static architecture and repository structure

Each locale ships as a full semantic HTML5 document. HTML supplies content, section navigation, metadata, and real language links. Shared CSS supplies type, layouts, focus, and motion. One small deferred vanilla JavaScript file handles the optional locale preference and section-fragment transfer. The browser uses the public static files directly. The component diagram shows the deployment boundary and which dependencies are optional.

Proposed structure for the implementation stage:

```text
amirlan-portfolio/
├── README.md
├── AGENTS.md
├── docs/
│   ├── requirements.md
│   ├── backlog.md
│   ├── content-inventory.md
│   ├── privacy.md
│   ├── traceability.md
│   ├── design.md
│   └── design/                # Editable diagrams and wireframes
└── site/                      # Proposed deployable root
    ├── index.html             # Kazakh
    ├── ru/index.html          # Russian
    ├── en/index.html          # English
    └── assets/
        ├── css/site.css       # Shared style and layout
        ├── js/locale.js       # Optional preference and fragment handling
        └── img/               # Cleared derivative only, when applicable
```

The keyed inventory governs copy. Keep equivalent structures and stable section IDs across the three documents. The implementation uses document-relative paths for shared assets and locale links so the site can also be previewed in a subdirectory. There is no runtime translation API or content fetch, build requirement, service worker, framework, dependency installation, PHP, database, or authentication.

### Localization and metadata

| Language | Source and canonical path | Explicit selector destination | Settings |
| --- | --- | --- | --- |
| Kazakh | `site/index.html` at `/` | `/?lang=kk` | `lang="kk"`, Kazakh title and description |
| Russian | `site/ru/index.html` at `/ru/` | `/ru/` | `lang="ru"`, Russian title and description |
| English | `site/en/index.html` at `/en/` | `/en/` | `lang="en"`, English title and description |

Place the UTF-8 declaration early in each document head and use the same encoding for all deployable text files. Each page has a meaningful localized title and description in its source. On the verified HTTPS origin, emit a self-canonical URL plus reciprocal `hreflang` alternatives for `kk`, `ru`, and `en` and `x-default` to `/`. Canonical and alternate URLs exclude query strings and fragments. All three pages include the language selector with self-named links tagged with the target language. Translate headings, copy, labels, alt text, and privacy messages through the [inventory](content-inventory.md). The browser’s native links handle basic navigation even when scripting is disabled or unavailable.

### Language preference and switching

The rendered locale always comes from the static URL. Use a single browser-local key, `amirlan-portfolio.locale`, and accept only `kk`, `ru`, and `en`. The preference belongs to the browser’s origin and is never sent as telemetry or joined to an identifier. Selecting Kazakh writes `kk` and restores the default. Clearing site data removes the saved choice. Document the behavior in each locale’s short privacy statement. See the [HTML Web Storage standard](https://html.spec.whatwg.org/multipage/webstorage.html#the-localstorage-getter).

| Flow | Proposed behavior |
| --- | --- |
| Explicit locale or deep link | `/ru/`, `/en/`, `/?lang=kk`, and any root link with a query or fragment honor the requested page. A shared URL alone does not change the saved preference. The Kazakh selector’s marker serves the root document and keeps Kazakh explicit. |
| Fresh bare-root entry | Only a new navigation to exactly `/` with no query or fragment is eligible to restore the preference. With a saved `ru` or `en`, replace that history entry with the matching same-origin path. With `kk`, a missing or invalid value, blocked storage, or unavailable navigation timing, show the Kazakh page. |
| Explicit switch | On an ordinary activation, use the destination from the authored language selector, attempt to save the target code, and carry a recognized current fragment. The browser makes a normal history entry. Leave modified clicks and new-tab behavior native. |
| Reload and history | Reload and Back/Forward honor the current URL. Handle Back from Kazakh root with the newly saved different preference by skipping auto-restore on history traversal. The redirected non-root route is ineligible for another restore. |
| Invalid fragment or storage failure | Drop unknown source fragments when enhancing a switch. Catch storage read or write failure and continue through the destination link. With JavaScript disabled, use the static selector links and native section links. Each page stays readable. |

Carried fragments resolve to the main landmark, a section within it, or the privacy footer. A direct locale request keeps native scrolling. The script reads the three authored locale links and accepts same-origin destinations within the site root. Storage supplies a locale key. Read storage only on eligible fresh bare-root entry and write it only on a valid explicit selector activation. Use Navigation Timing’s `navigate` type as the positive signal for auto-restore. [Navigation Timing Level 2](https://www.w3.org/TR/navigation-timing-2/#dom-performancenavigationtiming-type)

### InfinityFree delivery

Later, upload the **contents of `site/`** to the chosen supported free subdomain’s `htdocs` using File Manager or FTP. Keep docs, design files, private review records, originals, and credentials outside that root. Serve the locale directories as static index documents. Confirm directory indexing, direct locale and fragment links, the Kazakh selector query, case-sensitive asset paths, and the real HTTPS certificate in a browser. All asset requests stay on the verified HTTPS origin. Use the supported direct free subdomain for final metadata and record host validation or cookie behavior separately. Deployment and hosted checks remain pending. [InfinityFree free-subdomain HTTPS guidance](https://forum.infinityfree.com/t/changes-to-ssl-for-free-subdomains/110169) · [InfinityFree browser validation](https://forum.infinityfree.com/t/browser-security-system-features-and-limitations/49353)

## Architectural decisions

| ID | Proposed decision | Alternatives considered | Benefits | Limitations and trade-offs |
| --- | --- | --- | --- | --- |
| ADR-01 | Serve one complete static page per locale with shared assets. | One page with a JavaScript translation dictionary, or a template generator. | Direct URLs, useful source metadata, native links, and content with scripting disabled. | HTML structure is maintained in three files. A parity review is necessary whenever a section or content key changes. |
| ADR-02 | Store one locale code locally and restore it only on a fresh bare-root entry. Keep explicit routes authoritative. | URL-only choice, session storage, cookies, or automatic browser-language negotiation. | The chosen language can survive a later visit without a backend, request cookie, or account. Shared links and history stay predictable. | Preference is origin- and browser-specific. Storage can be blocked or cleared, and a return visit may make one extra request. The explicit Kazakh query requires canonical deduplication and a hosted check. |
| ADR-03 | Use native navigation, one shared stylesheet, and progressive enhancement. | A responsive JavaScript menu and animation library, or a CSS framework. | Visible navigation works on touch and keyboard. Motion respects user preferences. The public payload and dependency surface stay small. | Always-visible navigation costs header height on narrow screens. Each locale needs a manual wrapping and focus check. |
| ADR-04 | Use text-first cards and an optional consent-gated local portrait. | Image-led cards, embedded project demos, or an always-visible silhouette. | The site can launch with accurate content while consent is pending. Local media keeps network and provenance manageable. | The text-only version has less visual density. Any approved photo or media needs rights, optimized sizing, and accessible text. |

## Reuse and review

The sitemap, UML sources, and wireframes are original project documents. Mermaid is the documentation format. The proposed site ships native browser components, original CSS, and system-installed fonts. No third-party component, photo, icon, font asset, or template is included in the design deliverables. Record the exact source, license, and attribution of any reuse proposed later in the [asset register](content-inventory.md#asset-and-external-source-register). The [traceability matrix](traceability.md) links the design to requirements and planned tests. Review and checkpoint outcomes belong in the [teacher checkpoint log](backlog.md#teacher-supervision-checkpoints).

Assignment source is *Lesson 14[YV] - AI-driven Software Engineering - TSIS 01.pdf*, pp. 22–23 (T3), 26–27 (localization), 32 (deployment), 34–35 (content), and 48 (supervision).
