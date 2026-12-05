# InfinityFree HTTPS release procedure

**Status** Prepared for T7-R02 and T7-R06. Upload, final metadata, and hosted verification await an approved InfinityFree origin and deployment authorization.

## Prepare the release

1. Complete the pending [owner and participant checks](ai-code-review.md#owner-and-participant-checklist) and record the outcome. Identify the reviewed Git revision and its restorable snapshot.
2. Record the exact direct InfinityFree HTTPS origin once assigned. Set the canonical and four alternate declarations on each page using that origin and the exact paths below. Use query-free, fragment-free absolute HTTPS URLs in those head declarations. Keep the existing localized titles, descriptions, language declarations, relative assets, and native locale links. [InfinityFree certificate guidance](https://forum.infinityfree.com/t/changes-to-ssl-for-free-subdomains/110169) · [Google localized metadata guidance](https://developers.google.com/search/docs/specialty/international/localized-versions)

   | Declaration | Path appended to the approved origin |
   | --- | --- |
   | Kazakh self-canonical, `kk`, and `x-default` | `/` |
   | Russian self-canonical and `ru` | `/ru/` |
   | English self-canonical and `en` | `/en/` |

3. Confirm the browser renders the three candidate pages and that each contains one self-canonical and exactly one alternate for each of `kk`, `ru`, `en`, and `x-default`. The archived static runner was written for relative preview metadata. Review the absolute declarations separately against the approved origin.
4. From the approved revision, upload the contents of `site/` to `htdocs`. Review the payload against `git ls-tree -r --name-only HEAD site`. The current payload is three HTML files, one CSS file, one JS file, two WebP derivatives, and the favicon. Keep documentation, test evidence, snapshots, portrait originals, Git files, and credentials outside `htdocs`.

## Verify the deployed release

- **TC-07** Use a normal browser to open the exact HTTPS URLs for all three languages. Confirm the page's HTML, UTF-8 response and rendered glyphs, localized title and description, self-canonical and reciprocal alternates. Save small source excerpts and final URLs for each locale.
- **TC-19** Verify valid TLS, direct locale routes, fragments and explicit Kazakh (`/?lang=kk`), all same-origin assets, the uploaded file list, and absence of mixed content. Check desktop and mobile. In a clean browser session, record provider validation requests and cookies separately from site behavior. Confirm that a successful response served portfolio content. [InfinityFree browser validation guidance](https://forum.infinityfree.com/t/browser-security-system-features-and-limitations/49353)
- **TC-16** Take three cold-cache mobile-profile samples per locale. Use 390 × 844 CSS px, 150 ms latency, 200,000 B/s down, 93,750 B/s up, and 4× CPU slowdown where available. Record browser version, each transfer and LCP sample, and observed provider overhead. Compare first-party transfer with 500 KiB and median LCP with 2.5 s. Capture first-visit provider validation separately so a challenge page cannot be measured as the portfolio.

## Provider redirect and language restoration

1. On the actual HTTPS origin, use a clean browser profile with scripting and cookies enabled. Record the navigation URL sequence for a first visit, including any provider-added parameters.
2. Save Russian or English using the visible selector. Record the stored locale code and visit the bare root in a fresh navigation. Record the resulting URL and page language.
3. In the same test profile, if the provider issued a validation cookie, remove only that cookie while keeping local storage intact, then repeat the bare-root visit. Inspect the redirect chain, final page, and saved code. Repeat for the other saved language if a provider redirect can be observed.
4. Run controls for `/?lang=kk`, an unrelated query, a recognized fragment, reload, and Back. Record the URLs and outcomes. If the provider redirect does not occur with the key retained, mark that combination unverified.
5. Consider a narrowly scoped source change only if the hosted redirect is confirmed to prevent restoration while the key remains valid. Retain the existing local TC-21 result separately from the hosted follow-up.
