# T6 defect log

**Run date** 2026-12-05, Asia/Qyzylorda  
**Disposition** Confirmed issues are open for the later debugging stage. The site and first usable archive were preserved.

## DEF-01 — Privacy copy overstates language persistence

- **Impact** Low. A visitor who restricts site storage is told that a choice was saved even though it can be lost on a new visit.
- **Scope** FR-12, AC-12, TC-12. [Kazakh disclosure](../site/index.html#L193) · [Russian disclosure](../site/ru/index.html#L193) · [English disclosure](../site/en/index.html#L193) · [Storage fallback](../site/assets/js/locale.js#L31)
- **Expected** The disclosure accurately describes when the selected language persists.
- **Observed** Chrome was configured to deny localStorage access. English selection worked, and a fresh bare-root entry returned to Kazakh. The privacy statement continued to say the language choice is saved. This conflicts with the observed fallback, while the graceful-degradation checks themselves passed.
- **Reproduce** Run the denied-storage case in the browser harness. Select English, open the bare root, and compare the returned locale with the privacy statement. [Raw browser results](testing-evidence/browser-results.json)
- **Later verification** Review all three translations of the storage disclosure, then repeat normal and denied-storage cases.

## DEF-02 — Required source history is absent

- **Impact** Low, engineering evidence. The first usable snapshot is restorable, while the source-history requirement for AC-18 has no commits to inspect.
- **Scope** NFR-07, AC-18, TC-18. [Requirements](requirements.md) · [Static output](testing-evidence/static-run.txt)
- **Expected** Direct static serving, a restorable backup, and meaningful source commits.
- **Observed** The current and archived copies served all three routes and retained assets. `git rev-list --all --count` returned `0`. The archive fulfils the selected first-usable snapshot deliverable, while the AC-18 source-history condition remains unmet.
- **Reproduce** Run `git rev-list --all --count` from the repository root. Compare the result with AC-18 and the archive integrity and restore outputs.
- **Later verification** Inspect the recorded source history and repeat the restore check against the intended submission revision.

## Blocked verifications

LinkedIn returned HTTP 999 to the unauthenticated probe. The exact URL was present and browser activation worked locally. The result does not establish a broken destination. Actual hosting, owner review, an independent participant, and unavailable browsers and devices remain test prerequisites. See the [case results](testing.md#case-results) for the affected IDs.
