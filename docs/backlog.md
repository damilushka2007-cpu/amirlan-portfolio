# Agile backlog

**Owner** Amirlan Akhmetzhan  
**Plan** Two proposed iterations. The requirements, content, and design artifacts for Iteration 1 are drafted. Teacher checkpoint dates remain unscheduled.

P0 covers work that blocks review or release. P1 covers required polish that follows the core experience. P2 covers optional enhancements. Work in rank order and revisit priorities after each checkpoint.

## Iteration 1 — Requirements, design, and prototype

The iteration starts with a reviewable planning baseline. Its later outcome is an original static prototype with the three locale pages and the core navigation and content ready for CP-03.

| Rank | ID | Priority | Work item and exit evidence | Reference | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | BL-01 | P0 | Draft the requirements, eight stories, backlog, and test mapping. Present the planning baseline at CP-01. | T1, CP-01, US-01–US-08 | Drafted, review pending |
| 2 | BL-02 | P0 | Draft the three-locale inventory, content classifications, and risk controls. Review the profile claims, project summaries, professional URLs, and disclosure choices with Amirlan. | T2, FR-01–FR-06, FR-09, FR-11–FR-12, NFR-05 | Drafted, owner review pending |
| 3 | BL-03 | P0 | Prepare a sitemap, desktop and mobile low-fidelity wireframes, an editable sequence diagram, and an editable component diagram. Explain architecture, navigation, language switching, and storage. Record at least two design trade-offs and the source and license of any reuse. Present the [design package](design.md) at CP-02. | T3, FR-07–FR-10, NFR-01–NFR-03, NFR-07 | Drafted, review pending |
| 4 | BL-04 | P0 | Save the exact initial coding prompt and first usable output. Build and review the locale pages, text-only home view, required content, responsive navigation, professional links, and privacy statement. Preserve the first usable output in a repository snapshot and demonstrate the prototype at CP-03. | T4, T5, US-01–US-06, NFR-01–NFR-03, NFR-07 | Implemented locally, CP-03 pending |

Dependencies run from BL-01/BL-02 to CP-01, then BL-03 to CP-02, then BL-04 to CP-03. Record the actual feedback and baseline changes with each review.

## Iteration 2 — Quality, launch, and submission evidence

The goal is a reviewed release on a free InfinityFree HTTPS subdomain with traceable tests and a complete submission package.

| Rank | ID | Priority | Work item and exit evidence | Reference | Status |
| --- | --- | --- | --- | --- | --- |
| 5 | BL-05 | P0 | Review every locale with Amirlan, complete metadata and UTF-8 checks, and fix layout, accessibility, browser compatibility, and broken-link defects. | T5, T6, US-02–US-05, US-07, NFR-01–NFR-03, NFR-08 | Planned |
| 6 | BL-06 | P1 | Refine the dark styling and brief transitions. Verify reduced-motion behavior and measure performance against the agreed budget. | US-07, NFR-03–NFR-04 | Planned |
| 7 | BL-07 | P2 | Review portrait rights and consent. If cleared, prepare the public derivative and review the three alt texts. Otherwise record the text-only release decision. Verify any proposed project-specific links before inclusion. | US-02, US-06, FR-06, FR-11, NFR-05 | Conditional |
| 8 | BL-08 | P0 | Run the planned suite, including suitable automated checks and manual user testing with at least one other person. Review secrets, static input handling, graceful failure, and backup restoration. Log defects, corrections, and retests, and present the quality evidence at CP-04. Record hosted-only checks as pending until the relevant URL exists. | T6, CP-04, TC-01–TC-21 | Planned |
| 9 | BL-09 | P0 | Preserve at least six meaningful AI exchanges covering planning, implementation, testing, debugging, refactoring, and review. Ask an agent to review requirements coverage, security, accessibility, and maintainability. Verify important findings and record at least three accepted, one corrected, and one rejected suggestion, with reasons and evidence. | T7, CP-04 | Planned across both iterations |
| 10 | BL-10 | P0 | Create the free subdomain, upload cleared static files by File Manager or FTP, and check the live HTTPS URL in normal browsers. Recheck each locale, navigation path, asset, link, mobile layout, and any applicable form behavior. Record the URL, final commit, launch date, screenshots, and limits. Tag or archive the release. | T8, CP-05, NFR-04, NFR-06, TC-07, TC-16, TC-19 | Planned |
| 11 | BL-11 | P0 | Assemble the required submission, write the 400–600 word reflection, and prepare a short demonstration covering architecture, AI decisions, verification, security, limits, and the next improvement. Present the launch evidence at CP-05. | T8, CP-05 | Planned |

BL-05 to BL-07 build on the prototype. Gather AI evidence from the first planning interaction onward. Complete the local quality review and the agentic review before final release upload. Run hosted checks against the actual release candidate and resolve or disclose failures before CP-05.

### Iteration review

At each iteration review, demonstrate the available work, compare outcomes with the iteration goal, and record what changed, why it changed, and the affected IDs. Keep deferred work visible. Review is complete only when the corresponding event and its outcome have been recorded.

## Teacher supervision checkpoints

The assignment defines these five milestones on PDF p. 48. The log below is authoritative for status.

| ID | Assignment checkpoint | Evidence to present | Status | Review date | Teacher feedback or decision | Resulting changes |
| --- | --- | --- | --- | --- | --- | --- |
| CP-01 | Requirements approval | Scope, disclosure classifications, stories, acceptance criteria, backlog, and links-only contact scope. | Pending | — | — | — |
| CP-02 | Design approval | Sitemap, both wireframes, editable UML, architecture, multilingual plan, and trade-offs. | Pending | — | — | — |
| CP-03 | Prototype review | First local or deployed version, repository structure, initial AI output evidence, and identified risks. | Pending | — | — | — |
| CP-04 | Quality review | Traceability, executed test results, defects, agentic review, corrections, and any remaining hosted checks. | Pending | — | — | — |
| CP-05 | Launch review | Public HTTPS URL, final evidence, reflection, and short demonstration. | Pending | — | — | — |

After each actual checkpoint, record the date, teacher decision, evidence reference, affected IDs, and resulting changes. Record “No changes requested” only when the teacher actually gives that outcome. Pending means there is no recorded completed checkpoint.

## Evidence and submission

- Capture the AI platform, visible model name, date, exact prompts and complete responses, prompt summary, output used, issues found, changes made, and verification sources. Use sanitized inputs when gathering exchanges. For planning, the observed tool is OpenAI Codex on 2026-12-04. Preserve this exchange for the later evidence package.
- `01_Report.pdf` will contain requirements, backlog, ethics, design decisions, diagrams, traceability, test evidence, launch evidence, and the reflection.
- `02_Source` or repository link will contain the complete source, README, repository instructions, editable diagram source, and license information.
- `03_AI_Evidence.pdf` will include the exact prompts and complete responses for six or more meaningful exchanges, plus Amirlan’s evaluation.
- `04_Demo.txt` will contain the public HTTPS URL, final commit identifier, and known limitations. The planned website has no login. Keep all personal, repository, and hosting credentials out of the package.
- Submit the completed package to TSIS #01 in *AI-driven Software Engineering - Fall 2026 [WED18-21]* by **December 6, 2026 at 23:59:59**, as listed in the brief. Verify package completeness and formatting before submission. The brief states that resubmission is unavailable (pp. 43–44 and 51–53).

### Release definition of done

The public site works over HTTPS on desktop and mobile, all three languages are complete, and essential links and assets work. Evidence connects the requirements to design, code, tests, fixes, and release. Amirlan can explain the implementation, decisions, AI involvement, security, and known limitations. See the [traceability matrix](traceability.md).
