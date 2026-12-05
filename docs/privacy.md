# Privacy and ethical risk assessment

**Owner** Amirlan Akhmetzhan  
**Status** Planning assessment. Public classifications identify release candidates. Publish only the reviewed content and assets after the applicable checks below.

## Data classification

**Public** means suitable for the site after the owner reviews the final wording and link destinations. **Private** means limited to controlled storage, such as the owner’s storage, the visitor’s browser, or an authorized course channel. **Omitted** means excluded from collection and from the portfolio repository and deployable files. See the [content and asset inventory](content-inventory.md).

| Data | Class | Handling |
| --- | --- | --- |
| Name, student year, KBTU, Information Systems major, and School-Lyceum No. 92 | Public | Publish only the supplied name and academic facts. |
| Basketball, reading books, and vibe coding | Public | Use the supplied interests. |
| Hackathon first place and environmental project competition third place | Public | Publish the two supplied claims at this level of detail. |
| Five academic project titles, reviewed summaries, project-based subjects and skills, and AI Developer career goal | Public | Review learning-area and skill wording against project evidence. Verify individual contributions, attribution, and any additional claims before using them. |
| GitHub and LinkedIn profile URLs | Public | Use the supplied HTTPS destinations. LinkedIn is the professional contact route. |
| Telegram username contact URL | Public | Use the approved, username-only HTTPS destination. A signed-out preview showed the username without a phone number. |
| Project-specific repository or demo URLs, and screenshots | Private until approved | Keep candidates outside public files until checked for public access, ownership, consent, secrets, test data, and rights. A cleared approved item can be reclassified Public. |
| Portrait original and any unapproved edit | Private | Hold outside version control and the web root. Use only a separately cleared public derivative when consent and rights are recorded. |
| Approved portrait derivatives and portfolio screenshots | Public | Amirlan confirmed the necessary image rights or permission and approved the derivatives and screenshots for public GitHub distribution, alongside his prior approval of portrait use on the site. The site serves two metadata-checked WebP sizes with localized alt text. The original stays outside the repository, site, and snapshot. |
| Consent records, unpublished teacher feedback, and private participation or award evidence if later provided | Private | Keep only what is necessary. Share through the authorized review or course channel. Certificate scans and personal documents stay off the website. |
| Student ID, birth date, home address, personal email, personal phone numbers, grades, class schedule, and geolocation | Omitted | Exclude from site copy, outbound link destinations, domain names, screenshots, metadata, filenames, logs, and public repository history. |
| Unprovided award names, organizers, dates, grades, and course titles | Omitted | Use the approved general achievement wording and selected learning portfolio. |
| Third-party names, faces, contacts, and personal records | Omitted | The baseline excludes these. Any proposed addition requires explicit permission and a rights review before reclassification. |
| Hosting credentials, recovery codes, tokens, private repository URLs, and passwords | Omitted | Keep account secrets in the owner’s password manager or provider security controls. Keep them out of repository, AI prompts, screenshots, and course deliverables. |
| Visitor’s selected language | Private, browser-local | Store only the locale code after explicit selection. Read it only to restore a fresh bare-root visit. Retention depends on the browser and ends when site data is cleared. Do not send the saved value as a separate network payload or use it as an identifier. |
| Visitor contact submissions and analytics identifiers | Omitted | The proposed application has no form, analytics, tracking pixels, or application cookies. |

## Risk assessment

Likelihood and impact below are qualitative planning estimates before controls. Amirlan owns the mitigations and verifies them before release.

| ID | Risk | Likelihood | Impact | Control and verification |
| --- | --- | --- | --- | --- |
| PR-01 | Oversharing and cross-profile identification | Medium | High | Limit content to the public list and review all locales, image metadata, repository history, screenshots, and the deployment payload. Public facts and images can still be copied after publication. |
| PR-02 | Copyright and consent violations in photographs, screenshots, icons, fonts, or reused code | Medium | High | Prefer original material and system fonts. Record source, creator or rights holder, license or permission, and required credit for each asset. Exclude items with unresolved rights, and get explicit permission before publishing another person’s information or image. |
| PR-03 | Fabricated, inflated, or misattributed claims | Medium | High | Keep awards at the stated placements. Verify project descriptions and any claimed role or contribution against owner-reviewed materials. Keep unsupported certificates, dates, metrics, and approvals out of drafts intended for publication. |
| PR-04 | Bias or changed meaning in AI-generated text | Medium | Medium | Amirlan reviews each locale against the same facts and terminology. Check for stereotyping, inflated claims, altered achievement rankings, and tone changes. Review Kazakh and Russian text directly and correct translation errors before release. |
| PR-05 | GitHub or hosting account compromise | Medium | High | Use unique passwords and enable MFA where the account provider offers it. Verify account and upload destinations, keep a source backup, and exclude credentials from Git history, AI inputs, and the release bundle. Revoke or rotate any exposed secret and review affected access. |
| PR-06 | Third-party data handling and misleading privacy claims | Medium | Medium | Use direct professional links without embeds, trackers, or prefetched third-party assets. Verify only one local language key, with no tracking or external transfer. Disclose local storage and possible host or linked-service processing in every locale’s privacy statement. |
| PR-07 | Accidental publication through the repository, deployment, or evidence | Medium | High | Keep working evidence outside public files, inspect the exact staged files and upload selection, and remove sensitive material from screenshots and AI inputs before capture. Remove affected public files and replace the release if exposure occurs. |

## Portrait and asset publication

1. Amirlan records approval of the specific image for public web use. Record the source, creator or rights holder, date, and authorized use in private review evidence. Obtain permission from any identifiable third party or use a crop that excludes them.
2. Prepare a resized derivative. Remove GPS, camera and other unnecessary metadata, inspect the crop and background, and review localized alt text. Keep the original and approval record outside the repository and the hosted directory.
3. When consent or rights are unresolved, ship the text-only introduction. On withdrawal, remove the image and its references from the hosted release and public source under Amirlan’s control, then verify the new release. Previously copied or cached material may remain accessible elsewhere.

## Contact and release review

The site directs professional enquiries to LinkedIn and makes GitHub available for reviewing work. The Telegram link uses the supplied public username. Its signed-out preview returned HTTP 200 and displayed no phone number. Telegram account settings govern information visible to signed-in users. [Telegram username and phone privacy guidance](https://telegram.org/faq#q-if-someone-finds-me-by-username-messages-and-i-reply-will-they-know-my-number)

The privacy statement covers both storage outcomes. When JavaScript and browser storage are available, the selected language can be saved locally. In denied-storage and JavaScript-off tests, visitors could still choose a language and the site retained no preference for new visits. [Regression evidence](testing-evidence/debugging/after-browser.json)

The future deployable set consists of reviewed static pages and their public assets. Check page source, metadata, comments, file lists, image derivatives, and repository history before public release. Teacher feedback, personal documents, originals, course evidence, and deployment credentials remain outside the web root. Inspect a fresh browser visit to tell site-authored requests and storage apart from any provider behavior, then review the [draft public privacy statement](content-inventory.md#career-contact-and-privacy) against what is observed.

Source of privacy and ethics obligations is the TSIS #01 brief, pp. 10–11, 20–21, 29, and 44.
