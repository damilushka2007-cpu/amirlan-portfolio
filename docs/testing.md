# T6 testing and quality report

**Run date** 2026-12-05, Asia/Qyzylorda  
**Subject** The current local `site/` tree with the approved portrait, plus the first usable archive for the portrait-withheld and restore checks.  
**Result** 21 planned cases assessed. **11 PASS, 2 FAIL, 8 BLOCKED, 0 NOT RUN.** The 43 passing browser subchecks include local portions of formally blocked cases. No application fixes were applied.

These figures describe the original T6 run. The [debugging report](debugging.md) records the later fixes and regression checks.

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
