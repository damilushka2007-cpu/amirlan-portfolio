# T7 Agentic Code Review

**Reviewed revision** `c9cb4cec0d75efd13379ee18844a5d8cb92b0108` · **Review date** 2026-12-05, Asia/Qyzylorda

**Review findings at the baseline** The documented browser-test command could overwrite historical evidence, and the design omitted Telegram. See the [student decisions](#student-decision-table) for the approved disposition and follow-up. File and line references in the recommendations describe the reviewed revision.

## Scope and evidence

Reviewed [AGENTS.md](../AGENTS.md), [README.md](../README.md), the three locale documents, shared CSS and JavaScript, local assets, and the test runners. Compared them with the [requirements](requirements.md), [design and diagrams](design.md#design-artifacts), [implementation record](implementation.md), [content inventory](content-inventory.md), [privacy assessment](privacy.md), [security review](security-review.md), [traceability matrix](traceability.md), [T6 results](testing.md), [defect log](defect-log.md), [debugging report](debugging.md), and [refactoring report](refactoring.md).

- Fresh review checks passed for JavaScript syntax in the locale script and browser runner. A read-only Python standard-library check confirmed strict UTF-8 decoding, declared language, unique IDs, same-page link targets, one `h1` and `main`, absence of form/input/iframe elements, and resolution of canonical and alternate paths at the root and under a subdirectory in all three locales. This check did not validate HTML5 conformance or browser behavior. The full static runner could not start in the current Python environment because `lxml` was missing. The first usable ZIP matched its recorded SHA-256. [Prior full static audit](testing-evidence/refactoring/after/static-run.txt)
- Traceability records **13 PASS, 0 FAIL, 8 BLOCKED** across 21 formal cases. The saved refactoring outputs show **43 passing browser subchecks** and **10 passing focused subchecks**. These are prior runs. This review did not repeat the browser suite, probe third-party accounts, or inspect a deployment. Form testing remains **not applicable to the current links-only build**, pending CP-01 confirmation. [Traceability](traceability.md#acceptance-and-test-matrix) · [Browser output](testing-evidence/refactoring/after/browser-results.json) · [Focused output](testing-evidence/refactoring/after/targeted-regression.json) · [Form applicability](testing.md#contact-form-applicability)

## Requirements coverage

The observations below use the formal test case IDs. Local evidence for a blocked case is partial coverage.

| ID | Evidence and remaining verification |
| --- | --- |
| FR-01 | Home introduces Amirlan as a second-year KBTU Information Systems student in each locale. TC-01 PASS. |
| FR-02 | Education identifies KBTU, the program, and School-Lyceum No. 92. TC-01 PASS. |
| FR-03 | About covers the three hobbies and the two confirmed competition placements and activities. TC-02 PASS. |
| FR-04 | Five localized project entries, project-based learning areas, and skills are present. Project actions satisfy TC-04. Owner review of project-derived claims is still required by TC-03. See T7-R04. |
| FR-05 | Future Plans identifies AI Developer as a goal. TC-02 PASS. |
| FR-06 | The approved derivative has localized alt text. The captured tests cover the portrait and the text-only branch. TC-13 and TC-14 PASS. |
| FR-07 | Section and skip links resolve, and recorded keyboard checks pass. Independent participant coverage remains blocked under TC-08. See T7-R05. |
| FR-08 | Six switches, recognized fragments, explicit URLs, fresh bare-root restoration, and storage and script fallbacks passed locally. TC-05 and TC-21 PASS. Hosted behavior needs the provider check in T7-R06. |
| FR-09 | Saved static evidence checks 64 content keys per locale. TC-06 still requires the owner's translation review. See T7-R04. |
| FR-10 | Local `lang`, UTF-8, localized titles and descriptions, canonical paths, and reciprocal alternates are present. TC-07 remains blocked on final HTTPS URLs and hosted verification. See T7-R02. |
| FR-11 | The live source contains three approved HTTPS contact destinations and omits phone-bearing links. TC-04 PASS for project-link scope. TC-11 remains blocked on LinkedIn destination verification despite successful local activation. See T7-R03 and T7-R04. |
| FR-12 | Each privacy statement describes conditional storage and separates site behavior from host and linked services. The denied-storage and JavaScript-off regression passed. TC-12 PASS. |
| NFR-01 | The saved run checked all three locales at 320, 390, 768, and 1440 CSS pixels. TC-09 PASS. |
| NFR-02 | Local core destinations are one activation away. TC-08 still requires another participant. See T7-R05. |
| NFR-03 | Recorded keyboard, focus, headings, landmarks, contrast sampling, resizing, and alt checks support TC-10 and TC-14. Each axe run left gradient contrast for manual evaluation. This evidence supports the tested checks within the WCAG AA target. See T7-R05. |
| NFR-04 | Reduced motion passed TC-15. The latest nine loopback loads transferred 93,108–95,136 bytes, with per-locale median LCP of 924–940 ms. Hosted TC-16 remains blocked. See T7-R02. |
| NFR-05 | The reviewed script uses one key for explicit locale selection. Saved evidence reported no site cookies, analytics, contact input, or third-party requests on load. TC-12, TC-13, TC-14, and TC-21 PASS. Provider behavior remains a separate hosted check. |
| NFR-06 | Source has direct HTTPS external links, a matching snapshot checksum, and no candidate secrets in the saved audit. TC-18 and TC-20 PASS. Actual TLS, upload contents, and mixed content remain blocked under TC-19. See T7-R02. |
| NFR-07 | Eight deployable files serve without a runtime package or build. Shared assets, a verified snapshot, and meaningful Git commits satisfy TC-18. The evidence overwrite path and design drift are maintenance issues. See T7-R01 and T7-R03. |
| NFR-08 | Fresh UTF-8 source checks and prior Chrome and Edge runs support local behavior, including with JavaScript off. TC-07 and TC-17 still need hosted encoding and missing browser coverage. See T7-R02 and T7-R05. |

## Recommendations

Severity reflects the effect on evidence integrity, release readiness, or user experience. A verification gap describes missing evidence, while a confirmed issue has an observable mismatch in this revision.

### T7-R01 · Protect the original browser evidence

**Medium · Confirmed evidence-integrity issue · NFR-07 / TC-18**

The documented invocation sets up Playwright and axe but leaves `T6_EVIDENCE_DIR` unset. The runner then uses its own directory and writes screenshots, axe summaries, and `browser-results.json` to the same names as the committed T6 artifacts. A normal rerun can silently replace the record it is intended to preserve. This was verified by inspecting the write paths. [Testing instructions, line 77](testing.md#L77) · [Runner, lines 9–11](testing-evidence/run-browser.cjs#L9-L11) · [Screenshot write, line 142](testing-evidence/run-browser.cjs#L142) · [JSON writes, lines 331 and 425](testing-evidence/run-browser.cjs#L331) · [Final report write](testing-evidence/run-browser.cjs#L425)

**Change** Require an explicit new output directory and fail before launch if it contains evidence. Update the rerun command to use a fresh directory. **Verify** Run the revised command in a temporary directory and confirm fresh outputs. Repeat with the same path and expect a refusal. Compare checksums of the committed T6 JSON, axe reports, and screenshots before and after both attempts.

### T7-R02 · Validate the real InfinityFree release and finalize locale metadata

**Medium · Release gate · FR-10 / NFR-04 / NFR-06 / NFR-08 / TC-07, TC-16, TC-19**

The preview uses relative metadata on purpose. Google specifies fully qualified alternate URLs, and the design calls for self-canonical HTTPS URLs and reciprocal alternates on the verified origin. Relative assets suit the static deployment and should stay relative. The numeric LCP results are local and cannot capture host latency or browser validation. [KK head, lines 9–13](../site/index.html#L9-L13) · [RU head, lines 9–13](../site/ru/index.html#L9-L13) · [EN head, lines 9–13](../site/en/index.html#L9-L13) · [Deployment design, line 103](design.md#L103) · [Google Search Central locale guidance](https://developers.google.com/search/docs/specialty/international/localized-versions)

**Change** Once a release URL is approved, use its exact HTTPS origin in all three canonical and alternate declarations. Publish only the reviewed `site/` contents during the authorized deployment stage. **Verify** Use a normal fresh browser on the deployed host to inspect the certificate, UTF-8, all three heads and asset requests, mixed content, the upload list, and any provider-set cookies. Check one self-canonical and four fully qualified reciprocal alternates per page. Run three cold-cache mobile-profile loads per locale and compare transfer and median LCP with 500 KiB and 2.5 seconds. Record provider overhead separately. Preserve the responsive hero image priority unless measurements justify a change.

### T7-R03 · Bring the contact design into line with source and scope

**Low · Confirmed documentation drift · FR-11 / NFR-07**

The contact section exposes LinkedIn, GitHub, and Telegram in all three locales. The requirements and privacy inventory explicitly permit the username-only Telegram link, while the design narrative, sitemap, and component diagram describe only GitHub and LinkedIn. This makes the approved third-party boundary incomplete for someone using the diagrams to verify the release. [Design, line 31](design.md#L31) · [Sitemap, lines 30–31](design/sitemap.mmd#L30-L31) · [Component, lines 33–42](design/component.mmd#L33-L42) · [FR-11, line 53](requirements.md#L53) · [Contact markup, lines 181–186](../site/en/index.html#L181-L186)

**Change** Update those three design sources and the design reference for FR-11 to describe Telegram as optional username-only messaging. Keep LinkedIn as the professional route and GitHub as the work profile. **Verify** Render both Mermaid sources and compare all three displayed destinations with FR-11, AS-02, AS-03, AS-07, and the actual Contact anchors across the locales. Check that the design and site remain free of phone-bearing links.

### T7-R04 · Record owner review of publishable content and profile visibility

**Medium · Verification gap · FR-04 / FR-09 / FR-11 / NFR-05 / TC-03, TC-06, TC-11**

The static evidence covers page text and keys. Equivalent wording, project claims, and profile visibility require human checks. The prior signed-out probe returned HTTP 999 for LinkedIn, and the Telegram preview only establishes what it exposed signed out. Neither observation establishes a bad link or a disclosure. [Owner criteria, lines 90 and 100](requirements.md#L90) · [Translation criterion](requirements.md#L100) · [Contact scope and evidence](debugging.md#regression-results) · [Privacy and asset gate, lines 45–55](privacy.md#L45-L55)

**Change** Record the owner's side-by-side review of all five project summaries, their related learning and skills labels, and translated copy and accessibility labels. Check LinkedIn in a normal signed-out browser and check Telegram phone visibility using the owner's settings or a consenting independent account. Keep private supporting evidence outside the repository. **Verify** Record the date, revision, review scope, unresolved wording, and whether each public destination behaved as expected. Keep any unavailable case BLOCKED and avoid sending messages.

### T7-R05 · Complete the manual usability and browser matrix

**Medium · Verification gap · FR-07 / NFR-02 / NFR-03 / NFR-08 / TC-08, TC-17**

The automated smoke checks cover keyboard behavior, viewport reflow, and axe on desktop. They do not exercise an independent visitor or the remaining browser engines and mobile devices. The three styled lists rely on explicit list roles, which makes list, region, and locale announcements concrete things to check in Safari with VoiceOver. [Styled list markup, lines 73–84, 99–108, and 119–127](../site/en/index.html#L73-L84) · [Education list](../site/en/index.html#L99-L108) · [Skills list](../site/en/index.html#L119-L127) · [Axe checks, lines 323–333](testing-evidence/run-browser.cjs#L323-L333) · [Usability and browser coverage](testing.md#case-results)

**Change** Record a consenting participant finding Projects, Contact, and switching languages. Cover desktop Firefox, Safari on iOS, and Chrome on Android. Include VoiceOver for the locale selector, skip target, and styled lists where available. **Verify** Log browser and OS versions, tasks, activation counts, focus or announcements, and observed difficulty. Retain local no-script results and keep inaccessible environments BLOCKED.

### T7-R06 · Check provider redirects before widening preference restoration

**Medium · Conditional compatibility risk · FR-08 / NFR-05 / TC-19, TC-21**

The script restores a saved locale only when the root URL has no query or fragment and the navigation is fresh. InfinityFree documents a browser validation redirect that can add `?i=1`. If the redirect appears on a return visit while the saved preference still exists, the script would classify that resulting URL as explicit. There is no hosted reproduction in this review. Treating every query as equivalent to a bare root would also override explicit Kazakh and other deliberate URLs. [Locale logic, lines 39–52](../site/assets/js/locale.js#L39-L52) · [AC-21, line 102](requirements.md#L102) · [InfinityFree browser validation guidance](https://forum.infinityfree.com/t/browser-security-system-features-and-limitations/49353)

**Corrected proposal** Verify whether the provider redirect actually blocks restoration on the approved origin. Only if reproduced, propose a narrowly scoped exception for the verified provider-only parameter and preserve explicit locale, fragment, reload, and Back behavior. **Verify** Save Russian or English and compare bare-root visits with and without the provider challenge while retaining the locale key. Check `?lang=kk`, another query, a direct fragment, reload, and Back as controls. Record the URL sequence and whether storage remained available. Keep host cookies separate from site writes.

### T7-R07 · Keep the three static locale documents

**Low · Evaluated maintainability suggestion · FR-08 / FR-09 / FR-10 / NFR-07 / NFR-08**

Moving all locale content into one runtime JavaScript dictionary could reduce markup repetition. It would introduce a script requirement for essential translated content or require a second fallback and complicate per-locale source metadata. The current three documents meet ADR-01 and share the behavior and styles that benefit from reuse. [ADR-01, line 109](design.md#L109) · [Static English locale links, lines 36–42](../site/en/index.html#L36-L42) · [JavaScript-off criterion, line 140](requirements.md#L140)

**Proposed disposition** Reject the runtime rewrite. Keep the existing locale sources and update all affected versions and inventory keys together. **Verify** For future edits, rerun parity and no-script navigation checks and compare localized heads, IDs, and accessible labels across all three static URLs.

## Student decision table

Amirlan Akhmetzhan confirmed all seven dispositions in this conversation on 2026-12-05. The table records those decisions and documents the technical reasons. Teacher checkpoints remain pending. [Backlog and supervision](backlog.md#teacher-supervision-checkpoints)

| ID | Student decision | Technical justification | Follow-up |
| --- | --- | --- | --- |
| T7-R01 | Accepted | Reproducible browser runs need separate output directories so the original course evidence remains verifiable. | Guard implemented. See [regression evidence](testing-evidence/t7/regression.txt). |
| T7-R02 | Accepted | The actual HTTPS origin is required for final metadata, and only the deployed browser journey can establish TLS, delivery, and hosted performance. | [T8 verified metadata, TLS, eight release files, and performance](deployment.md). |
| T7-R03 | Accepted | The design must represent the approved username-only Telegram destination alongside GitHub and LinkedIn. | [Design, sitemap, and component diagram updated](design.md#design-artifacts). |
| T7-R04 | Accepted | Translation parity checks cannot establish meaning, the validity of project claims, or what external profiles expose to different viewers. | [Hosted contact retry](testing-evidence/t8/profile-results.json) confirmed GitHub and Telegram. LinkedIn and [owner review](#owner-and-participant-checklist) remain blocked. |
| T7-R05 | Accepted | Independent use and real device coverage are needed for the required task, keyboard, and browser evidence. | [Three hosted desktop browsers passed](testing-evidence/t8/compatibility.json). Independent participant and real iOS and Android checks remain blocked. |
| T7-R06 | Corrected | A provider redirect must be observed with a saved preference before considering an exception. A broad change could override an explicit locale choice. | [Failure reproduced on the live host for Russian and English](testing-evidence/t8/redirect-regression.json). The scoped fix passed a live-provider browser override. [Re-upload and public verification pending](deployment.md#re-upload-and-public-retest). |
| T7-R07 | Rejected | Separate static pages preserve accessible native links, localized source metadata, and navigation without JavaScript. Shared CSS and JavaScript keep maintenance focused while parity checks cover the locale documents. | ADR-01 retained. |

## Owner and participant checklist

- [ ] **Owner · TC-03 and TC-06** Compare all five project summaries and related learning and skills labels against your work. Review the Kazakh, Russian, and English text, navigation labels, portrait alt text, metadata, and privacy text for equivalent meaning. Record the revision, date, and any corrections.
- [ ] **Owner · TC-11** Open the three supplied links in a normal signed-out browser. Confirm the intended LinkedIn profile and check Telegram phone visibility in account settings or from a consenting independent account. Record the outcome without including phone numbers, credentials, or private screenshots.
- [ ] **Independent participant · TC-08** Ask one consenting person other than you to find Projects, find Contact, and switch to a different language starting at the top of a locale page. Record completed tasks, activation counts against the two-activation goal, and difficulties. Use a participant label instead of their name.
- [ ] **Browser coverage · TC-17** Repeat core navigation and locale switching in desktop Firefox, Safari on iOS, and Chrome on Android. Where available, use VoiceOver on iOS to check the skip link, current language announcement, and styled lists. Record OS and browser versions and mark unavailable environments BLOCKED.
