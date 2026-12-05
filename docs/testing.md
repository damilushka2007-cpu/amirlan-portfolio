# T6 testing and quality report

**Run date** 2026-12-05, Asia/Qyzylorda  
**Subject** The current local `site/` tree with the approved portrait, plus the first usable archive for the portrait-withheld and restore checks.  
**Result** 21 planned cases assessed. **11 PASS, 2 FAIL, 8 BLOCKED, 0 NOT RUN.** The 43 passing browser subchecks include local portions of formally blocked cases. No application fixes were applied.

These figures describe the original T6 run. The [debugging report](debugging.md) records the later fixes and regression checks. The [T8 hosted testing](#t8-hosted-testing) section records the current release status.

## Environment and method

- Ran Playwright on Windows with Chrome 158.0.8127.38 and Edge 158.0.4370.45. The separate snapshot and link-routing run used Chrome 158.0.8127.108. Each run records the version it observed.
- Served the unmodified site from loopback. Started fresh browser contexts for applicable tests, including the mobile 390 × 844 CSS px touch viewport at device scale factor 2. The desktop screenshot viewport was 1440 × 960 CSS px at scale factor 1.
- Used parse5 8.1.1 for HTML5 parser errors, Python 3.12.16 with lxml for inventory and structure, Node.js 26.14.0, and axe-core 4.14.0 for accessibility screening. The HTML check combined parsing and explicit structural assertions. It was not a complete HTML conformance audit.
- **PASS** requires sufficient evidence for the case within its planned scope. **FAIL** records an observed mismatch. **BLOCKED** means a necessary condition was unavailable after the local portion was attempted. **NOT RUN** means no execution was attempted. Teacher checkpoint outcomes remain pending.

## Case results

| Test | Expected | Observed | Status | Evidence |
| --- | --- | --- | --- | --- |
| TC-01 | Show the correct identity, education, major, and year in each locale. | All three matched the brief and inventory, including KBTU, second-year Information Systems, and School-Lyceum No. 92. | **PASS** | [Static](testing-evidence/static-run.txt) |
| TC-02 | Show the confirmed hobbies, extracurricular participation, placements, and career goal. | All three matched the inventory. Exactly two award cards per page showed first place in the hackathon and third place in the environmental competition. | **PASS** | [Static](testing-evidence/static-run.txt), [Browser](testing-evidence/browser-results.json) |
| TC-03 | Show five translated projects and evidence-based learning areas, with owner review. | All five projects appeared once in each locale and their descriptions, subjects, and skills matched the inventory. Amirlan’s project-copy review was unavailable. | **BLOCKED** | [Static](testing-evidence/static-run.txt), [Browser](testing-evidence/browser-results.json) |
| TC-04 | Show project links only for verified, cleared destinations. | The five cards in each locale stayed readable as text with zero project links or placeholder actions. | **PASS** | [Static](testing-evidence/static-run.txt) |
| TC-05 | Switch every locale pair while retaining a known fragment, active marker, reload, and history. | All six ordered transitions retained `#education`. Active language, reload, Back, and Forward matched the expected URLs. | **PASS** | [Browser](testing-evidence/browser-results.json) |
| TC-06 | Show equivalent, complete interface and content translations after review by Amirlan. | All 63 keys per locale were accounted for, including four keys represented by split copy. Automated parity passed. Owner review of the final translations was unavailable. | **BLOCKED** | [Static](testing-evidence/static-run.txt), [Screenshots](#screenshots) |
| TC-07 | Verify localized heads, UTF-8 glyphs, canonical URLs, and alternates on public HTTPS. | Local HTML and browser screenshots confirmed language, title, description, UTF-8, relative canonical and reciprocal alternate paths, and `x-default`. The public HTTPS origin is pending. | **BLOCKED** | [Static](testing-evidence/static-run.txt), [HTML](testing-evidence/html5-parse.txt), [Screenshots](#screenshots) |
| TC-08 | Navigate each section and reach core destinations in at most two activations with a separate participant. | All 13 region targets resolved per locale. Projects, Contact, and each alternate locale were available in one activation. The browser run had no independent participant. | **BLOCKED** | [Browser](testing-evidence/browser-results.json) |
| TC-09 | Reflow all locales at 320, 390, 768, and 1440 CSS px. | All 12 combinations had matching content and scroll widths, with zero inspected elements outside the viewport. Desktop and mobile captures showed usable hero, cards, and controls. | **PASS** | [Browser](testing-evidence/browser-results.json), [Screenshots](#screenshots) |
| TC-10 | Keep keyboard order and focus visible, expose semantics, and support 200% text sizes and target contrast. | Tab and Enter exercised the skip link. Each locale had 17 focus stops in DOM order and no invisible focus stop. Doubling root font size at 320 px produced no horizontal overflow. axe found zero violations and deferred gradient contrast to inspection. Supplemental sampled ratios passed. | **PASS** | [Browser](testing-evidence/browser-results.json), [Axe](#evidence), [Static](testing-evidence/static-run.txt) |
| TC-11 | Follow both supplied HTTPS profile links and verify their destinations. | Six browser activations resolved to the exact expected URLs in intercepted navigation. Live GitHub returned HTTP 200. The live LinkedIn unauthenticated probe returned HTTP 999, so its profile content could not be verified. | **BLOCKED** | [Profiles](testing-evidence/profile-probes.txt), [Supplement](testing-evidence/supplemental-run.txt) |
| TC-12 | Keep the disclosure accurate and limit browser data to the explicitly chosen locale. | Normal contexts wrote only one locale key, set no cookies, and issued no third-party requests or submissions. With storage blocked, the choice was lost on return while the privacy copy still said it was saved. DEF-01. | **FAIL** | [Browser](testing-evidence/browser-results.json), [Defects](defect-log.md) |
| TC-13 | Serve a complete text-only hero from the portrait-withheld version. | The restored first usable snapshot had no portrait file, DOM image, portrait element, or portrait request in all three routes. A Kazakh screenshot shows the full fallback hero. | **PASS** | [Static](testing-evidence/static-run.txt), [Supplement](testing-evidence/supplemental-run.txt), [Screenshots](#screenshots) |
| TC-14 | Load the approved portrait with metadata removed and localized alt text. | Both WebP files had only image chunks. The browser loaded the portrait and exact CI-13 alt text for each locale at all four widths. Owner approval for portfolio use is recorded. | **PASS** | [Static](testing-evidence/static-run.txt), [Browser](testing-evidence/browser-results.json), [Screenshots](#screenshots) |
| TC-15 | Respect reduced motion while retaining content and usable keyboard navigation. | Normal motion used 260 ms startup, 180 ms transitions and smooth scrolling. Reduced mode used 0 ms and automatic scrolling. The Projects link and next keyboard focus worked in both modes for all locales. | **PASS** | [Browser](testing-evidence/browser-results.json) |
| TC-16 | Meet the transfer and LCP targets on the hosted release. | Nine throttled local cold-cache loads met the numeric targets. Median LCP was 1,028 ms KK, 976 ms RU, and 960 ms EN. The public InfinityFree release was unavailable. | **BLOCKED** | [Browser](testing-evidence/browser-results.json) |
| TC-17 | Run the target browser matrix and verify native behavior with JavaScript off. | Chrome and Edge passed the local journeys with JavaScript on and off. Firefox desktop, Safari on iOS, and Chrome on Android were unavailable. Mobile Chrome viewport emulation did not count as device coverage. | **BLOCKED** | [Browser](testing-evidence/browser-results.json) |
| TC-18 | Serve a clean copy, restore the backup, and identify meaningful commits. | Both isolated copies served all locale pages and retained assets without a build. Git reported zero reachable commits. DEF-02. | **FAIL** | [Static](testing-evidence/static-run.txt), [Defects](defect-log.md) |
| TC-19 | Verify the actual InfinityFree HTTPS release, certificate, paths, and mixed content. | The local test confirmed eight public files and working local routes and assets. Public URL, certificate, final HTTPS metadata, uploaded file list, and hosted behavior were unavailable. | **BLOCKED** | [Static](testing-evidence/static-run.txt), [Security](security-review.md) |
| TC-20 | Recover from an unknown fragment without errors. | All three locales stayed readable, navigated to Projects, and dropped the invalid fragment during language switching. No JavaScript console errors were captured. | **PASS** | [Browser](testing-evidence/browser-results.json) |
| TC-21 | Restore valid preferences only on bare-root entry and handle unavailable storage. | Saved RU and EN restored, explicit locale URLs and reload were respected, and KK reset succeeded. Empty, invalid, and denied storage fell back to KK. Back and Forward passed in the six transition tests. | **PASS** | [Browser](testing-evidence/browser-results.json) |

## Contact form applicability

**Not applicable to the current build, pending CP-01 teacher confirmation.** Static inspection found zero `form`, `input`, `textarea`, or `select` elements in the three pages. The Contact section routes visitors to professional profiles, and the local run observed no submission. Form field validation, submission handling, and success or error messages have no implementation to test. This applicability note is separate from the 21 test statuses.

## Performance measurements

The loopback test launched three fresh Chrome contexts per locale at 390 × 844 CSS px with cache disabled, 150 ms simulated latency, 200,000 B/s download, 93,750 B/s upload, and 4× CPU slowdown. LCP came from the browser PerformanceObserver. Transfer is the sum of same-origin navigation and resource transfer sizes reported by the browser. Compare these local measurements with the 500 KiB and 2.5 s targets. TC-16 remains blocked on the hosted run and its provider overhead.

| Locale | LCP samples (ms) | Median LCP (ms) | Transfer (bytes per load) |
| --- | --- | --- | --- |
| Kazakh | 1068, 1024, 1028 | 1028 | 94,459 |
| Russian | 976, 1028, 976 | 976 | 94,590 |
| English | 956, 964, 960 | 960 | 92,658 |

## Accessibility and HTML notes

Axe reported 21 passing rules and zero violations in each desktop page. Its `color-contrast` rule marked nine hero, button, and award nodes per locale for review because it could not resolve their background layers. The supplementary contrast calculation covered the known button fills, the award gradient’s brighter endpoint, and a conservative hero grid composite. Recorded ratios included 5.70:1 for hero accent text, 6.22:1 for the hero paragraph, 9.23:1 for the outlined button, 8.76:1 for award accent text, and 12.07:1 for focus against the header. This is a scoped evaluation of sampled states. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

Parse5 reported zero HTML5 parse errors. Static checks found no unresolved fragment or ARIA label targets, duplicate IDs, missing local assets, or UTF-8 replacement characters. Browser runs for the checked local flows recorded no JavaScript errors or failed document/asset responses attributable to the current site.

## Screenshots

| Locale | Desktop, 1440 CSS px | Mobile, 390 CSS px |
| --- | --- | --- |
| Kazakh | [Desktop](testing-evidence/screenshots/kk-desktop.png) | [Mobile](testing-evidence/screenshots/kk-mobile.png) |
| Russian | [Desktop](testing-evidence/screenshots/ru-desktop.png) | [Mobile](testing-evidence/screenshots/ru-mobile.png) |
| English | [Desktop](testing-evidence/screenshots/en-desktop.png) | [Mobile](testing-evidence/screenshots/en-mobile.png) |

The six PNGs are full-page Chrome captures. The [portrait-withheld capture](testing-evidence/screenshots/kk-portrait-withheld.png) shows the restored snapshot. [Image dimensions and SHA-256 checksums](testing-evidence/screenshot-inventory.txt) record the saved files.

## Evidence

- [Playwright console output](testing-evidence/browser-run.txt) and [structured observations](testing-evidence/browser-results.json), including CSS sizes, focus, requests, measured performance, and storage.
- [Static run](testing-evidence/static-run.txt), [HTML5 parser output](testing-evidence/html5-parse.txt), [snapshot and link activation output](testing-evidence/supplemental-run.txt), and [public profile HTTP probes](testing-evidence/profile-probes.txt).
- Axe JSON for [Kazakh](testing-evidence/axe-kk.json), [Russian](testing-evidence/axe-ru.json), and [English](testing-evidence/axe-en.json).
- Reproducible automation is in [run-browser.cjs](testing-evidence/run-browser.cjs) and [run-static.py](testing-evidence/run-static.py). Set `T6_PLAYWRIGHT` to a local Playwright package and `T6_AXE_JS` to a local axe bundle. The browser runner requires a new output directory under an existing parent and refuses to reuse any existing path. In PowerShell, run:

  ```powershell
  $env:T6_EVIDENCE_DIR = Join-Path $env:TEMP ('portfolio-browser-' + [guid]::NewGuid())
  node docs/testing-evidence/run-browser.cjs
  ```

  Run `python docs/testing-evidence/run-static.py` with lxml available. Both runners operate on loopback and keep dependencies outside the website.

The [security review](security-review.md) and [defect log](defect-log.md) retain the findings for debugging and CP-04. The [traceability matrix](traceability.md) records the status of every test.

## T8 hosted testing

**Run date** 2026-12-05, Asia/Qyzylorda. **Public release tested** `da5a11e`. **Result** **15 PASS, 1 FAIL, 5 BLOCKED, 0 NOT RUN** across the 21 formal cases. TC-07, TC-16, and TC-19 passed on HTTPS. TC-21 moved from local PASS to hosted FAIL after the provider redirect defect was reproduced. The candidate fix passed a browser override test against the live provider. The public retest awaits upload. [Deployment record](deployment.md) · [Traceability](traceability.md#acceptance-and-test-matrix)

| Previously blocked case | Hosted observation | Result |
| --- | --- | --- |
| TC-03 Projects and learning areas | Five distinct project cards, three learning areas, and three skills appeared in every locale. The owner has yet to validate the descriptions against project evidence. | **BLOCKED** |
| TC-06 Translation review | All three locale documents rendered with the expected language, localized metadata and labels. The 64-key static check passed. Owner review of meaning and accuracy remains open. | **BLOCKED** |
| TC-07 Hosted metadata and UTF-8 | All three pages returned UTF-8 HTML and displayed localized text. Each had one exact self-canonical, four reciprocal absolute HTTPS alternates, and the correct `x-default`. The three response bodies matched the release. | **PASS** |
| TC-08 Navigation and participant | Each locale’s six primary section links resolved by keyboard. All six language transitions worked. The consenting independent participant session has yet to run. | **BLOCKED** |
| TC-11 External contacts | All nine keyboard activations reached the approved destinations in the browser route check without referrers. Signed-out GitHub and Telegram showed the intended public profiles or username. LinkedIn returned HTTP 999 before its sign-in wall, leaving the profile identity unverified. | **BLOCKED** |
| TC-16 Hosted performance | Nine cold-cache mobile-profile samples after provider validation met both targets. The initial provider challenge was logged separately. | **PASS** |
| TC-17 Browser compatibility | Three journeys each passed in Chrome 158.0.8127.108, Edge 158.0.4370.45, and Firefox 159.0. Cold JavaScript-disabled visits hit provider validation. Native links worked with JavaScript off after browser validation. Real iOS Safari and Android Chrome coverage remains open. | **BLOCKED** |
| TC-19 HTTPS and release files | Public Chrome accepted the certificate and reported TLS 1.3. The three pages and five assets returned HTTP 200 and matched the eight-file release manifest. All observed portfolio requests used HTTPS. Private File Manager access was outside this check. | **PASS** |

Source observations, raw checks, and timings are in [hosted-results.json](testing-evidence/t8/hosted-results.json). [Contact retry](testing-evidence/t8/profile-results.json) and [desktop compatibility retry](testing-evidence/t8/compatibility.json) supersede the corresponding first-run harness errors. The provider-expiry result is recorded separately as the TC-21 product failure in the [focused before-and-after trace](testing-evidence/t8/redirect-regression.json).

### Hosted regression details

- **Layout and accessibility.** All 12 locale/viewport combinations at 320, 390, 768 and 1440 CSS px had no horizontal overflow. Portraits loaded with the localized alt text. Each desktop locale passed skip-link focus and activation, visible 3 px focus, 200% text resizing, and reduced-motion scroll checks. Axe 4.14.0 found zero violations and left its gradient contrast rule for manual assessment. The prior manual contrast samples remain applicable because the hosted CSS matched the tested release.
- **Switching and storage.** All six locale pairs preserved the Projects fragment and passed reload and Back. Unknown fragments recovered. The normal return path, explicit Kazakh, other queries, invalid or cleared storage, and denied storage behaved as expected. On two cache-disabled revalidations, after removing only `__test`, InfinityFree returned `/?i=1` and left the UI in Kazakh while `ru` or `en` remained in storage. The replacement script restored both saved choices when supplied only to the test browser. Explicit queries, fragments, reload, and Back passed in the before-and-after check.
- **Performance.** Playwright used a 390 × 844 touch viewport in Chrome, cache disabled, 150 ms latency, 200,000 B/s down, 93,750 B/s up, and 4× CPU slowdown. Provider validation preceded each sample. All nine LCP candidates were images. The separate first-visit desktop validation path took 1,724 ms until the portfolio was ready in that run.

| Locale | LCP samples (ms) | Median LCP (ms) | First-party transfer per sample |
| --- | --- | --- | --- |
| Kazakh | 1,020 / 1,084 / 972 | 1,020 | 77,171 bytes |
| Russian | 932 / 940 / 1,000 | 940 | 77,208 bytes |
| English | 1,084 / 1,012 / 1,004 | 1,012 | 76,603 bytes |

### Hosted screenshots

Full-page captures from the public release were taken in Chrome at 1440 CSS px desktop and 390 CSS px touch-mobile viewport. The mobile screenshots are emulated viewport evidence.

| Locale | Desktop | Mobile |
| --- | --- | --- |
| Kazakh | [Screenshot](testing-evidence/t8/kk-desktop.png) | [Screenshot](testing-evidence/t8/kk-mobile.png) |
| Russian | [Screenshot](testing-evidence/t8/ru-desktop.png) | [Screenshot](testing-evidence/t8/ru-mobile.png) |
| English | [Screenshot](testing-evidence/t8/en-desktop.png) | [Screenshot](testing-evidence/t8/en-mobile.png) |

The [owner and participant checklist](ai-code-review.md#owner-and-participant-checklist) remains open. Form submission is still not applicable to the links-only release, pending CP-01 teacher confirmation.
