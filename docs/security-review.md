# T6 security and privacy review

**Run date** 2026-12-05, Asia/Qyzylorda  
**Scope** Read-only review of the local static site, repository text and first usable snapshot, browser network and persistence, and the two supplied professional link destinations. Public hosting controls remain unverified.

## Original T6 review results

| Area | Expected | Observed |
| --- | --- | --- |
| Exposed secrets and private files | Keep account credentials, private records, and the original portrait outside the public tree. | The deployable root matched an allowlist of eight files. A focused scan of 38 current and archived text entries found no candidate matches for common private-key, GitHub, AWS, credential-literal, or JWT patterns. The original photograph was outside the website and archived snapshot. [Static output](testing-evidence/static-run.txt) |
| Locale input and navigation | Resolve only supported locales and known section IDs using fixed same-origin destinations. | Source uses the `kk`, `ru`, and `en` map and an allowlist of fragments. Invalid, cleared, and denied storage and unknown fragments exercised the expected fallback. Source review found no insertion of visitor data into HTML and no application endpoint. [Locale script](../site/assets/js/locale.js) · [Browser observations](testing-evidence/browser-results.json) |
| Storage, tracking, and submissions | Store only the explicit language choice. Initiate no tracking, cookie writes, or visitor submissions. | Clean contexts began with empty local storage. Explicit language switching wrote one locale-code key. Context cookies stayed empty and the observed application requests were same-origin GETs. The pages contained zero forms or visitor input controls. [Browser observations](testing-evidence/browser-results.json) · [Static output](testing-evidence/static-run.txt) |
| Accuracy of privacy disclosure | Explain persistence consistently with browser behavior. | Declining storage still permitted navigation and caused a fresh root entry to fall back to Kazakh. The privacy copy promised that the choice was saved. DEF-01 remains open. [Defect log](defect-log.md) |
| Public photograph | Serve approved derivatives only, with localized alt text and sensitive metadata removed. | Amirlan’s explicit portfolio-use approval is recorded. The two WebPs contain image chunks only. Local browsers loaded the approved portrait and each locale’s alt text. The pre-approval snapshot served a complete text-led hero without a portrait file, element, or request. [Static output](testing-evidence/static-run.txt) · [Snapshot browser output](testing-evidence/supplemental-run.txt) |
| Profile links | Use the supplied direct HTTPS destinations and limit referrer disclosure. | All three locales use both exact links with `rel="noreferrer"`. Six local browser activations reached the intended targets in the route check. GitHub returned HTTP 200. The unauthenticated LinkedIn probe returned HTTP 999, so public visibility is unverified. [Link routing](testing-evidence/supplemental-run.txt) · [HTTP probes](testing-evidence/profile-probes.txt) |
| HTTPS and hosting | Verify the public certificate, path behavior, uploaded files, mixed content, and any provider-specific cookies or security headers. | Local markup used HTTPS for both external profile links and relative asset paths. The InfinityFree site was unavailable, so hosted certificate, mixed content, upload scope, cookies, and headers remain BLOCKED. [Testing results](testing.md#case-results) |
| Backup and change history | Restore the static site and track meaningful Git versions. | Restored the first usable ZIP and served a clean copy of the current site with all retained assets. Zero reachable commits were present. DEF-02 remains open. [Static output](testing-evidence/static-run.txt) · [Defect log](defect-log.md) |

The checks covered the actual site and its current static architecture. The pattern scan is limited to the stated scope and signatures. It provides no coverage for provider credentials, account settings, or data outside the repository. No third-party profile received test data beyond ordinary HTTPS requests to its supplied public URL.

## Debugging follow-up

The localized disclosure now matches tested storage behavior. The public Contact section contains GitHub, LinkedIn, and a username-only Telegram destination. No phone-bearing link remains, and the signed-out Telegram preview showed no phone number. The first Git commits were created after removal of the phone-bearing URL and use a no-reply address. The [debugging report](debugging.md) and [regression outputs](testing-evidence/debugging/after-browser.json) record the observed results. LinkedIn public visibility and hosted security checks remain blocked.

## T8 hosted security review

**Date** 2026-12-05, Asia/Qyzylorda. **Scope** The public HTTPS portfolio, same-origin network activity, signed-out contact destinations, and the shipped release files. [Hosted observations and hashes](testing-evidence/t8/hosted-results.json)

| Check | Observed result |
| --- | --- |
| Certificate and mixed content | Chrome trusted the certificate and negotiated TLS 1.3. The portfolio requested only same-origin HTTPS resources, with no observed mixed-content warnings. The deployment record contains the certificate validity interval. |
| Release contents | The eight allowed public HTTP 200 responses matched the audited Git blobs. The release ZIP and repository checks exclude credentials, the original portrait, private backups, and course records from the web root. The private server listing was outside the public test. |
| Provider storage | The InfinityFree challenge requested `/aes.js` and created its `__test` cookie. The observed cookie was host-scoped, `SameSite=Lax`, with `Secure` and `HttpOnly` unset. The application does not set this cookie. |
| Application storage and contact | The only tested site-managed key was `amirlan-portfolio.locale`. The portfolio made same-origin GETs, displayed no forms, and initiated no third-party calls on load. The signed-out public Telegram preview showed the supplied username without a phone link or number. LinkedIn required sign-in to verify the profile. No messages were sent. |
| Redirect boundary | Provider cookie renewal caused a saved language to be ignored on the live release. The candidate restores only when the exact production root receives the observed `?i=1` query with the bare root as referrer. Explicit routes and queries, fragments, reloads, and Back retain their existing behavior. The patched script was tested in a local browser override and still needs the hosted re-upload. [Before and after](testing-evidence/t8/redirect-regression.json) |

InfinityFree’s first-visit browser validation can prevent fresh no-script clients and automated HTTP clients from reaching the application. The observed restriction belongs to the provider layer. [InfinityFree browser validation](https://forum.infinityfree.com/t/browser-security-system-features-and-limitations/49353)
