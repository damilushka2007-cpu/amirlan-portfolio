# Debugging and regression checks

**Date** 2026-12-05, Asia/Qyzylorda

**Outcome** Both confirmed T6 defects are fixed and verified. The current [traceability matrix](traceability.md) records **13 PASS, 0 FAIL, 8 BLOCKED, 0 NOT RUN**. The original [T6 report](testing.md) and its evidence preserve the earlier results.

## Changes

- **DEF-01** All three privacy statements now explain that saving a language choice requires JavaScript and browser storage. Language links remain usable when either is unavailable. The locale script is unchanged.
- **DEF-02** The repository now has a source baseline and a separate privacy fix. Both commits were made at the times recorded by Git on 2026-12-05. The first usable ZIP remains the earlier snapshot.
- **Contact scope** Removed the WhatsApp link and its phone-bearing destination before the first commit. GitHub and LinkedIn remain, alongside the supplied username-only Telegram link. The signed-out Telegram landing page returned HTTP 200 and showed the supplied public username with no phone link or visible phone-number pattern. Signed-in visibility can depend on account settings. [Public preview evidence](testing-evidence/debugging/telegram-public-preview.json) · [Telegram FAQ](https://telegram.org/faq#q-if-someone-finds-me-by-username-messages-and-i-reply-will-they-know-my-number)

Only the Contact and Privacy markup changed on the website. The shared stylesheet, locale script, picture assets, and first usable archive retained their earlier SHA-256 fingerprints.

## Regression results

Chrome 158.0.8127.108 ran the same checks against the local site before and after the fixes. The baseline had **3 PASS and 7 FAIL**. The corrected revision had **10 PASS and 0 FAIL**. [Before output](testing-evidence/debugging/before-browser.json) · [After output](testing-evidence/debugging/after-browser.json) · [Regression script](testing-evidence/debugging/run-regression.cjs)

| Check | Before | After |
| --- | --- | --- |
| TC-12 privacy disclosure | Three locales said the choice was saved even with storage denied. | All three explain the availability condition and how switching behaves without persistence. |
| TC-12 and TC-21 locale behavior | Normal, denied-storage, and JavaScript-off modes followed the expected locale paths in each language. | All nine mode-and-locale combinations still worked. Normal mode saved one locale key. The other modes switched languages and returned to Kazakh on a fresh bare-root visit. |
| TC-11 local Contact checks | All three supported destinations could be activated per locale. One phone-bearing link remained on each page. | Each locale had three correctly labeled HTTPS links with `rel="noreferrer"` and zero phone-bearing links. All nine activations reached the expected targets in an intercepted browser test at 320 CSS pixels. |
| TC-18 source history and restore | Zero reachable commits. The original snapshot was restorable. | Two source commits were reachable at the time of the check. The snapshot and clean current copy both served all locale routes and retained assets without a build. |

The [static retest](testing-evidence/debugging/after-static.txt) verified the localized copy against the content inventory, the contact destinations, UTF-8, assets, and restore behavior. The [HTML5 parse](testing-evidence/debugging/after-html5-parse.txt) found zero errors across the three pages. A separate check found the removed number absent from the working files, source commits, and archive entries.

The live [profile probes](testing-evidence/debugging/after-profile-probes.txt) returned HTTP 200 for GitHub and HTTP 999 for LinkedIn. The LinkedIn URL still passed local activation. Its signed-out profile content remains unverified, so TC-11 stays **BLOCKED**. No messages were sent.

## Git history

| Commit | Actual commit time (UTC+05:00) | Scope |
| --- | --- | --- |
| `1e10bd0` | 2026-12-05 14:09:01 | Initial local source baseline with the three approved contact destinations and redacted before-fix evidence. |
| `afff303` | 2026-12-05 14:09:49 | Localized privacy copy, requirements, and matching content inventory. |

The source commits use the public GitHub account’s no-reply address. [Git log captured during regression](testing-evidence/debugging/verified-history.txt)

## Remaining blockers

- **TC-03 and TC-06** Amirlan's review of project copy and translations.
- **TC-07, TC-16, and TC-19** A deployed InfinityFree HTTPS URL and hosted metadata, performance, and release checks.
- **TC-08** An independent manual-test participant.
- **TC-11** A verifiable signed-out LinkedIn profile response.
- **TC-17** Firefox desktop, Safari on iOS, and Chrome on Android coverage.

Contact-form testing remains not applicable to the current build pending teacher confirmation. Deployment and all teacher checkpoints remain pending.
