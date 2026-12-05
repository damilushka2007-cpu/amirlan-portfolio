# First usable implementation

**Project** amirlan-portfolio  
**Stage** TSIS #01 T4 local prototype  
**Date** 2026-12-05

The assignment brief defines the assessment and evidence requirements. Amirlan’s implementation request authorized a local build and snapshot. He later approved public use of the supplied portrait on this portfolio. All teacher checkpoints remain pending.

## Source

| File | Responsibility |
| --- | --- |
| [site/index.html](../site/index.html) | Kazakh default page with localized title, description, sections, and controls. |
| [site/ru/index.html](../site/ru/index.html) | Equivalent Russian page. |
| [site/en/index.html](../site/en/index.html) | Equivalent English page. |
| [site/assets/css/site.css](../site/assets/css/site.css) | Responsive composition, typography, visual states, CSS illustrations, and motion preferences. |
| [site/assets/js/locale.js](../site/assets/js/locale.js) | Explicit language switching, shared fragment transfer, and browser-local preference restoration. |
| [site/favicon.ico](../site/favicon.ico) | Local AA monogram for browser tabs, added after the first usable snapshot. |
| [portrait-360.webp](../site/assets/img/portrait-360.webp) and [portrait-720.webp](../site/assets/img/portrait-720.webp) | Responsive hero portrait derivatives, added after the first usable snapshot. |

Each page contains the complete content and navigation in semantic HTML. The shared stylesheet uses an original navy and lavender palette, serif display typography, and abstract patterns paired with the five project cards. These patterns are decorative. The website includes the two supplied competition placements, the education timeline, the professional profiles, and learning areas and skills drawn from the academic projects. It introduces no course-completion claims, ratings, or unverified project destinations.

The current hero shows the approved portrait beside the introduction on desktop and below it on smaller screens. The WebP derivatives preserve the original framing without retouching. They measure 360 × 480 and 720 × 960 pixels and contain no EXIF, XMP, or embedded color profile. Each locale uses the alt text specified by CI-13 in the [content inventory](content-inventory.md). The original remains outside the repository, preview, and release.

The local browser loaded the portrait in all three locales. The portrait appeared beside the introduction at 1440 CSS pixels and below it at 390 CSS pixels. Neither viewport had horizontal overflow.

## Locale and delivery behavior

- HTML supplies native language and section links, UTF-8, localized metadata, one primary heading, and a keyboard skip link. Ordinary language selection writes one locale code to `localStorage`. A fresh bare-root visit can restore that code. Explicit locale URLs, fragments, reloads, and browser history remain authoritative. Blocked storage preserves normal navigation.
- Styles use visible focus and mobile wrapping. Decorative motion and smooth scrolling apply only when the browser reports no reduced-motion preference. Each CSS illustration carries no information beyond its adjacent text.
- Static links and assets are relative to their pages. The locale script resolves the project root from its own asset URL. The same files can serve at a domain root or in a preview subdirectory.
- Local pages declare their canonical and reciprocal alternate paths, including `x-default`. Before a public release, use the actual HTTPS origin for absolute canonical and alternate URLs in all three document heads. Upload only the contents of `site/` to the future InfinityFree document root and verify the hosted paths, metadata, and certificate in a browser. [Localized URL guidance](https://developers.google.com/search/docs/specialty/international/localized-versions) · [InfinityFree HTTPS guidance](https://forum.infinityfree.com/t/changes-to-ssl-for-free-subdomains/110169)

## Verification performed

| Check | Observed result on 2026-12-05 |
| --- | --- |
| Local static HTTP | The three page routes, explicit Kazakh query, stylesheet, and script returned HTTP 200. The three served HTML files matched their source bytes. Preview logs showed a browser-generated favicon request returning 404. A local favicon was added and its HTTP response was rechecked. |
| Static structure | All three pages had distinct locale attributes, one primary heading, five project cards, two award cards, valid fragment references, and the two supplied professional link destinations. Relative paths resolved at the root and under a test directory. The first snapshot contained only HTML, CSS, and JavaScript in the site root. |
| Browser layouts | Inspected desktop and mobile views. Measured 320, 390, 768, and 1440 CSS pixel viewports in all three locales. In all 12 combinations, the document’s scroll width equalled its content width. |
| Browser keyboard and navigation | Tab showed a visible focus outline on the skip link. Enter focused the main landmark. Verified all six ordered language transitions with a matching section fragment, browser Back and Forward, restoration on a fresh root visit, and explicit Kazakh precedence. |
| Locale script logic | Node.js syntax check and 17 isolated environment checks passed. Cases included missing and invalid preferences, storage failure, navigation timing, recognized and unknown fragments, modified clicks, and nested preview paths. |
| Portrait and links | The first usable snapshot contained no portrait. Checked the two supplied link destinations in the HTML. Public profile availability was outside this local check. |

These are implementation smoke checks. The full [T6 verification plan](traceability.md) still covers hosted HTTPS, hosted metadata and performance, the browser and device matrix, and manual testing with another participant. The CSS reduced-motion branch was inspected in source. An emulated or device-level reduced-motion check and owner review of the translations remain pending.

## Snapshot and local preview

The first usable repository snapshot is `snapshots/first-usable-implementation.zip`. It contains the site, documentation, and editable design sources. It excludes Git internals, the original photograph, hosted credentials, and the archive itself. Preview the workspace or the extracted archive using the command in the [README](../README.md#local-preview). No deployment occurred.

## Initial implementation prompt

OpenAI Codex, 2026-12-05. The user’s implementation request is reproduced as text. The photograph is outside this record.

> Continue the existing amirlan-portfolio project and implement the complete personal website for TSIS #01 according to the existing requirements, content inventory, privacy assessment, wireframes, UML diagrams, and architecture decisions. Build a premium, visually distinctive, modern AI developer portfolio with a dark navy background, subtle purple accents, elegant typography, professional portrait area using my attached photograph only after my explicit approval for public publication, smooth animations, responsive layouts, education timeline, selected learning areas, skills, project showcase, hobbies, achievements, extracurricular activities based only on confirmed information, future AI developer career goals, GitHub and LinkedIn links, and a concise privacy statement. Include all five academic projects and both confirmed competition achievements without inventing additional facts. Implement complete Kazakh, Russian, and English versions using separate static HTML pages as specified in the design, Kazakh as the default language, localized metadata, UTF-8 encoding, accessible language switching with saved preferences, keyboard navigation, visible focus indicators, translated alternative text, and reduced-motion support. Use semantic HTML5, maintainable shared CSS, and vanilla JavaScript with no unnecessary dependencies, paid APIs, authentication, or database. Ensure compatibility with InfinityFree static HTTPS hosting and use relative asset paths. Make the design polished and original rather than a generic template. Preserve the first usable implementation as a repository snapshot or meaningful Git commit, update README.md and AGENTS.md, document the implementation, and provide local preview instructions. Do not invent test results, teacher approvals, or deployment evidence. Do not deploy yet. Summarize the implementation and created files.
