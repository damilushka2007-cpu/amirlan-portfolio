# T6 defect log

**Run date** 2026-12-05, Asia/Qyzylorda  
**Disposition** DEF-01 and DEF-02 are fixed and retested on 2026-12-05. The before-fix observations below are preserved. [Debugging report](debugging.md)

## DEF-01 — Privacy copy overstates language persistence

- **Impact** Low. A visitor who restricts site storage is told that a choice was saved even though it can be lost on a new visit.
- **Scope** FR-12, AC-12, TC-12. [Kazakh disclosure](../site/index.html#L194) · [Russian disclosure](../site/ru/index.html#L194) · [English disclosure](../site/en/index.html#L194) · [Storage fallback](../site/assets/js/locale.js#L31)
- **Expected** The disclosure accurately describes when the selected language persists.
- **Observed** Chrome was configured to deny localStorage access. English selection worked, and a fresh bare-root entry returned to Kazakh. The privacy statement continued to say the language choice is saved. This conflicts with the observed fallback, while the graceful-degradation checks themselves passed.
- **Reproduce** Run the denied-storage case in the browser harness. Select English, open the bare root, and compare the returned locale with the privacy statement. [Raw browser results](testing-evidence/browser-results.json)
- **Fix** The localized disclosure now explains the availability condition and how visitors can switch languages without saving their preference.
- **Retest — PASS** The corrected copy passed in all three locales. Normal, denied-storage, and JavaScript-off conditions produced the expected locale behavior. [Before evidence](testing-evidence/debugging/before-browser.json) · [After evidence](testing-evidence/debugging/after-browser.json)

## DEF-02 — Required source history is absent

- **Impact** Low, engineering evidence. The first usable snapshot is restorable, while the source-history requirement for AC-18 has no commits to inspect.
- **Scope** NFR-07, AC-18, TC-18. [Requirements](requirements.md) · [Static output](testing-evidence/static-run.txt)
- **Expected** Direct static serving, a restorable backup, and meaningful source commits.
- **Observed** The current and archived copies served all three routes and retained assets. `git rev-list --all --count` returned `0`. The archive fulfils the selected first-usable snapshot deliverable, while the AC-18 source-history condition remains unmet.
- **Reproduce** Run `git rev-list --all --count` from the repository root. Compare the result with AC-18 and the archive integrity and restore outputs.
- **Fix** Created a local source baseline with approved contacts and a separate privacy correction. Git recorded both commit times during this debugging stage.
- **Retest — PASS** The fixed revision had two reachable source commits. The verified ZIP and a clean copy of the current site served all three locales and their assets. [History evidence](testing-evidence/debugging/verified-history.txt) · [Restore evidence](testing-evidence/debugging/after-static.txt)

## Blocked verifications

LinkedIn again returned HTTP 999 to the signed-out probe. Local activation passed and public visibility remains unverified. See the [debugging report](debugging.md#remaining-blockers) for the full list of pending prerequisites.

## DEF-03 — Provider revalidation can ignore the saved language

- **Impact** Medium for FR-08 and AC-21. Returning visitors can see Kazakh even while a supported Russian or English preference is still present.
- **Observed on InfinityFree** On the deployed `da5a11e` release, choose Russian or English, delete only the test session’s `__test` cookie, disable caching, then open the root. The provider serves `/aes.js` and redirects to `/?i=1`. Both stored codes remained valid, but the Kazakh page stayed visible. The address-bar, fragment, reload, and history controls behaved as expected.
- **Fix and regression** Commit `55b950e` recognizes the exact observed provider return on the assigned HTTPS origin, with the bare root as referrer and no fragment. Both Russian and English restored with the new script in a browser-only override against the real provider. Explicit query, fragment, reload, and Back controls passed. [Before and after](testing-evidence/t8/redirect-regression.json)
- **Hosted disposition** FAIL on the uploaded release. The corrected file is in the updated eight-file ZIP. Public verification must be repeated after the owner re-uploads the file. [Deployment record](deployment.md#re-upload-and-public-retest)
