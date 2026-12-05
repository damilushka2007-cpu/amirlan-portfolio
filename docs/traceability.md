# Requirements traceability

**Status** After refactoring, the 21 cases remain **13 PASS, 0 FAIL, 8 BLOCKED, 0 NOT RUN**. The [refactoring report](refactoring.md#regression-results) records 43 passing browser checks and 10 passing focused regression checks. The [original T6 report](testing.md) and [debugging report](debugging.md) retain their evidence.

The historical T6 screenshots and link results show the earlier two-link Contact section.

## Requirements coverage

The [requirements baseline](requirements.md) defines FR, NFR, US, and AC IDs. The tables map each requirement through its story, acceptance criteria, design, backlog, and planned test. The [implementation record](implementation.md#source) identifies the files used by the first usable snapshot.

| Requirement | Story | Acceptance criteria | Backlog | Proposed design |
| --- | --- | --- | --- | --- |
| FR-01 | US-01 | AC-01 | BL-02, BL-03, BL-04 | `#home` in the [desktop wireframe](design/desktop-wireframe.svg) and [mobile wireframe](design/mobile-wireframe.svg) |
| FR-02 | US-01 | AC-01 | BL-02, BL-03, BL-04 | `#education` timeline in the [desktop wireframe](design/desktop-wireframe.svg) and [sitemap](design/sitemap.mmd) |
| FR-03 | US-01 | AC-02 | BL-02, BL-03, BL-04 | `#about`, `#hobbies`, `#achievements`, and `#activities` in the [information architecture](design.md#information-architecture) |
| FR-04 | US-02 | AC-03 | BL-02, BL-03, BL-04 | `#projects`, `#subjects`, and `#skills` in the [sitemap](design/sitemap.mmd) and [information architecture](design.md#information-architecture) |
| FR-05 | US-01 | AC-02 | BL-02, BL-03, BL-04 | `#future` in the [information architecture](design.md#information-architecture) |
| FR-06 | US-06 | AC-13, AC-14 | BL-02, BL-03, BL-04, BL-07 | Conditional hero in [layout](design.md#layout-and-accessibility) and ADR-04 in [decisions](design.md#architectural-decisions) |
| FR-07 | US-04 | AC-08, AC-10 | BL-03, BL-04, BL-05 | Header, skip target, and sections in the [sitemap](design/sitemap.mmd) and [layout](design.md#layout-and-accessibility) |
| FR-08 | US-03, US-07 | AC-05, AC-17, AC-21 | BL-03, BL-04, BL-05 | [Switching and preference behavior](design.md#language-preference-and-switching) and [sequence](design/sequence.mmd) |
| FR-09 | US-03 | AC-06 | BL-02, BL-03, BL-04, BL-05 | [Localization](design.md#localization-and-metadata) backed by the [content inventory](content-inventory.md) |
| FR-10 | US-03 | AC-07 | BL-03, BL-05, BL-10 | [Static locale sources and metadata](design.md#localization-and-metadata) |
| FR-11 | US-02, US-05 | AC-04, AC-11 | BL-02, BL-03, BL-04, BL-05, BL-07 | Contact and project links in the [information architecture](design.md#information-architecture). The [sitemap](design/sitemap.mmd) and [component diagram](design/component.mmd) show username-only Telegram alongside GitHub and LinkedIn. |
| FR-12 | US-05 | AC-12 | BL-02, BL-03, BL-04, BL-08 | Footer `#privacy` in the [information architecture](design.md#information-architecture) and CI-38 in the [inventory](content-inventory.md#career-contact-and-privacy) |
| NFR-01 | US-04 | AC-09 | BL-03, BL-04, BL-05 | [Viewport layout rules](design.md#layout-and-accessibility) and [mobile wireframe](design/mobile-wireframe.svg) |
| NFR-02 | US-04 | AC-08 | BL-03, BL-04, BL-05, BL-08 | Visible header navigation in [layout](design.md#layout-and-accessibility) |
| NFR-03 | US-04, US-06 | AC-10, AC-14 | BL-03, BL-05, BL-07, BL-08 | Contrast, focus, landmarks, and image behavior in [layout](design.md#layout-and-accessibility) |
| NFR-04 | US-07 | AC-15, AC-16 | BL-03, BL-06, BL-08, BL-10 | Motion and optional local image in [layout](design.md#layout-and-accessibility) |
| NFR-05 | US-03, US-05, US-06 | AC-12, AC-13, AC-14, AC-21 | BL-02, BL-03, BL-04, BL-07, BL-08 | [Local preference boundary](design.md#language-preference-and-switching) and [portrait gate](privacy.md#portrait-and-asset-publication) |
| NFR-06 | US-08 | AC-18, AC-19, AC-20 | BL-03, BL-08, BL-10 | [Delivery boundary](design.md#infinityfree-delivery) and [fixed URL and fragment handling](design.md#language-preference-and-switching) |
| NFR-07 | US-08 | AC-18 | BL-03, BL-04, BL-08 | [Static architecture](design.md#static-architecture-and-repository-structure) and [component diagram](design/component.mmd) |
| NFR-08 | US-03, US-07 | AC-07, AC-17 | BL-03, BL-05, BL-08, BL-10 | [UTF-8 locale documents](design.md#localization-and-metadata) and [native link fallback](design/sequence.mmd) |

## Acceptance and test matrix

| Criterion | Test | Planned check and evidence | Result | Result evidence |
| --- | --- | --- | --- | --- |
| AC-01 | TC-01 | Compare Home and Education in each locale with CI-14–CI-17 and the owner’s facts. Retain a content review record. | **PASS** | [Observed result](testing.md#case-results) |
| AC-02 | TC-02 | Compare hobbies, extracurricular participation, both competition placements, and career goal in each locale with CI-18–CI-22, CI-34, and CI-44–CI-46. Check for added claims. | **PASS** | [Observed result](testing.md#case-results) |
| AC-03 | TC-03 | Count five unique projects per locale. Check CI-24–CI-33 and the learning and skills labels in CI-48–CI-56 against project evidence. Record Amirlan’s review and flag unsupported course or proficiency claims. | **BLOCKED** | [Observed result](testing.md#case-results) |
| AC-04 | TC-04 | Compare each project link with its clearance record and open it where supplied. Inspect the text-only branch for entries without a link. | **PASS** | [Observed result](testing.md#case-results) |
| AC-05 | TC-05 | Use each of the six ordered transitions between different languages. Test the current-locale marker, known section fragments, direct URLs, refresh, and browser Back. Record the source and destination URLs. | **PASS** | [Observed result](testing.md#case-results) · [Refactor check](refactoring.md#regression-results) |
| AC-06 | TC-06 | Review every content key and all site-authored labels and messages across the locales. Record wording changes and the owner’s translation review. | **BLOCKED** | [Observed result](testing.md#case-results) |
| AC-07 | TC-07 | Inspect all three hosted versions for `lang`, UTF-8, localized titles and descriptions, canonical and alternate URLs. Verify displayed Kazakh and Cyrillic glyphs in a real browser and record a source extract. | **BLOCKED** | [Exact assigned-domain metadata passed locally](testing-evidence/infinityfree-release/static-run.txt). Hosted source and rendering checks await upload. |
| AC-08 | TC-08 | Exercise all section links and direct fragments. Ask a consenting participant to find Projects, Contact, and switch language. Record activations and observed difficulties. | **BLOCKED** | [Observed result](testing.md#case-results) |
| AC-09 | TC-09 | Check all three locales at 320, 390, 768, and 1440 CSS pixels. Inspect reflow, visible controls, clipping and horizontal overflow. Keep representative desktop and mobile captures. | **PASS** | [Observed result](testing.md#case-results) · [Refactor check](refactoring.md#regression-results) |
| AC-10 | TC-10 | Test skip-link focus, tab order, activation, focus visibility, heading and landmark structure, accessible names, 200% text resizing, and contrast. Record a keyboard walkthrough and relevant automated findings. | **PASS** | [Observed result](testing.md#case-results) · [Refactor check](refactoring.md#regression-results) |
| AC-11 | TC-11 | From each locale, follow the profile and username-only messaging links. Compare the three URLs with AS-02, AS-03, and AS-07. Check for personal phone numbers in content and link destinations, and record sign-in or visibility limits. | **BLOCKED** | [Local routing and public profile results](debugging.md#regression-results) · [Refactor check](refactoring.md#regression-results) |
| AC-12 | TC-12 | Review privacy copy, Contact markup, requests, and storage before and after switching locale. Compare the disclosure with normal storage, denied storage, and JavaScript-off behavior. Confirm the sole site-authored write, collection exclusions, and host separation. | **PASS** | [Disclosure and storage retest](debugging.md#regression-results) · [Refactor check](refactoring.md#regression-results) |
| AC-13 | TC-13 | Inspect the candidate built with the portrait withheld. Look for image files, source references, network requests, and blank portrait space. Keep a release file list and screenshot. | **PASS** | [Observed result](testing.md#case-results) |
| AC-14 | TC-14 | If a portrait is cleared, review the private clearance record, inspect the public derivative’s metadata, and verify image rendering and localized alt text. Record the evidence privately where needed. | **PASS** | [Observed result](testing.md#case-results) · [Refactor check](refactoring.md#regression-results) |
| AC-15 | TC-15 | Compare normal and reduced-motion modes, including startup and section navigation. Inspect authored transition duration, scrolling behavior, content visibility, and focus continuity. | **PASS** | [Observed result](testing.md#case-results) · [Refactor check](refactoring.md#regression-results) |
| AC-16 | TC-16 | On the hosted release, take three cold-cache mobile-profile measurements per locale. Capture first-party transferred bytes, median LCP, network settings, and any host overhead. | **BLOCKED** | [Observed result](testing.md#case-results) · [Refactor check](refactoring.md#regression-results) |
| AC-17 | TC-17 | Record the desktop and mobile browser versions in NFR-08. Walk through the core journeys in each browser and run a separate local no-JavaScript smoke check. | **BLOCKED** | [Observed result](testing.md#case-results) · [Refactor check](refactoring.md#regression-results) |
| AC-18 | TC-18 | Serve a clean copy with a basic static server, without build steps. Inspect repository structure and source history, then restore a backup into a separate directory and verify that it serves. | **PASS** | [History and restore retest](debugging.md#regression-results) · [Refactor check](refactoring.md#regression-results) |
| AC-19 | TC-19 | Browse the actual InfinityFree subdomain over HTTPS on desktop and mobile. Inspect the certificate, assets, mixed content, uploaded file list, navigation, and the deployable paths. | **BLOCKED** | [Observed result](testing.md#case-results) |
| AC-20 | TC-20 | Load each locale with an unknown fragment and follow a known section link and locale link. Check readable content, a clean console, and valid resulting URLs. | **PASS** | [Observed result](testing.md#case-results) · [Refactor check](refactoring.md#regression-results) |
| AC-21 | TC-21 | Select Russian and English and revisit the bare root on the same origin. Confirm restoration, explicit Kazakh and other deep-link precedence, switching back to Kazakh, reload, and Back/Forward. Try cleared, invalid, and unavailable storage and verify safe fallback. Capture URLs and the single storage key. | **PASS** | [Original result](testing.md#case-results) · [Storage regression](debugging.md#regression-results) · [Refactor check](refactoring.md#regression-results) |

## Execution and evidence

- **T7-R01 and T7-R03** The [local regression evidence](testing-evidence/t7/regression.txt) confirms the overwrite guard (NFR-07, supporting TC-18), unchanged hashes for 49 historical files, and the corrected design-to-source contact mapping (FR-11, supporting TC-11). Both Mermaid diagrams rendered, and the protected [Chrome and Edge rerun](testing-evidence/t7/browser-results.json) passed all 43 local browser subchecks. TC-11 still needs external profile verification.
- **T7-R02 and T7-R06** The [InfinityFree release procedure](infinityfree-release.md) records the assigned-domain metadata, upload contents, and local release results. TC-07, TC-16, TC-19, and the hosted redirect follow-up remain blocked on deployment. TC-21 retains its local PASS.
- **T7-R04 and T7-R05** The [owner and participant checklist](ai-code-review.md#owner-and-participant-checklist) covers TC-03, TC-06, TC-08, TC-11, and TC-17. These cases remain blocked pending the listed people, profile access, and browsers.

- Plan to execute at least 12 tests, as required by T6. Execute all applicable planned cases before release. Record TC-14 as **Not applicable** with a reason if the portrait is withheld. TC-13 covers the withholding behavior regardless of the final portrait decision.
- Form submission and validation are **Not applicable to the current build, pending CP-01 teacher confirmation**. TC-12 found zero forms or visitor input controls, and TC-11 exercised the links-only contact route. This is an applicability note outside the 21 test statuses.
- Use automated HTML, link, accessibility, and smoke checks where suitable. Include a manual user session with at least one other person. Keep participant identities and any identifying screenshots out of public evidence.
- Log each test run with date, release or commit, test environment, expected and observed results, evidence location, defect reference, and retest outcome. Use **Pass**, **Fail**, **Blocked**, or **Not applicable** only when there is recorded evidence or a documented applicability decision.
- Use a real browser for production smoke checks. InfinityFree documents browser validation on its free hosting, which can limit scripted requests. Preserve any such response as an environment observation alongside browser evidence. [InfinityFree browser security documentation](https://forum.infinityfree.com/t/browser-security-system-features-and-limitations/49353)

The test plan follows the TSIS #01 brief, pp. 28–29, 32, and 49–50.
