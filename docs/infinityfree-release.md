# InfinityFree HTTPS release procedure

**Status** The uploaded release at `https://amirlan-portfolio.free.nf` passed the T8 metadata, performance, and HTTPS checks. Re-upload of the provider-redirect fix and its public retest are pending. [Deployment record](deployment.md)

## Release contents

Each HTML document has one self-canonical and the same four absolute, reciprocal alternates. Localized titles, descriptions, language declarations, relative assets, and native locale links are preserved. [Google localized metadata guidance](https://developers.google.com/search/docs/specialty/international/localized-versions)

| Declaration | HTTPS URL |
| --- | --- |
| Kazakh self-canonical, `kk`, and `x-default` | `https://amirlan-portfolio.free.nf/` |
| Russian self-canonical and `ru` | `https://amirlan-portfolio.free.nf/ru/` |
| English self-canonical and `en` | `https://amirlan-portfolio.free.nf/en/` |

The ZIP contains exactly the eight files under `site/`. The archive starts at the document root:

```text
index.html
favicon.ico
ru/index.html
en/index.html
assets/css/site.css
assets/js/locale.js
assets/img/portrait-360.webp
assets/img/portrait-720.webp
```

## Upload in InfinityFree File Manager

1. Sign in to the [InfinityFree Client Area](https://dash.infinityfree.com/). Open the hosting account for `amirlan-portfolio.free.nf` and select **File Manager**.
2. Open the `htdocs` document root for this domain. Depending on the account layout, the path is `/htdocs` or `/amirlan-portfolio.free.nf/htdocs`. Keep a local copy of any existing site files before replacing them. [InfinityFree document root guidance](https://forum.infinityfree.com/t/why-are-my-files-deleted-after-uploading-them/49310/)
3. Inside `htdocs`, choose **Zip & Extract** and select `infinityfree-release.zip`. If ZIP upload fails, extract it locally and use **Upload** to upload the files. Create `ru`, `en`, `assets/css`, `assets/js`, and `assets/img` as needed and upload each file to its corresponding path. [InfinityFree ZIP upload behavior](https://forum.infinityfree.com/t/unzip-files-in-the-new-file-manager/116215/2)
4. Refresh File Manager. Confirm `index.html` and `favicon.ico` are directly in `htdocs` and the other six files match the tree above. If an existing default page masks `index.html`, back it up and rename the placeholder. Keep the archive itself outside the public document root.
5. Open `https://amirlan-portfolio.free.nf/`, `/ru/`, and `/en/` in a fresh browser session. Confirm the intended portfolio renders on each URL, the portraits and styling load, and the language links work. Record the upload outcome and complete the checks below. [InfinityFree HTTPS guidance](https://forum.infinityfree.com/t/changes-to-ssl-for-free-subdomains/110169)

## Verify the deployed release

- **Local release evidence** The [static audit](testing-evidence/infinityfree-release/static-run.txt) verified all eight files, exact canonical and alternate values, UTF-8, relative assets and locale navigation, and served isolated copies of the release and the original snapshot. The [browser regressions](testing-evidence/infinityfree-release/browser-run.txt) passed 43 of 43 checks in Chrome 158.0.8127.108 and Edge 158.0.4370.45. The browser runs used loopback.
- **TC-07** Use a normal browser to open the exact HTTPS URLs for all three languages. Confirm the page's HTML, UTF-8 response and rendered glyphs, localized title and description, self-canonical and reciprocal alternates. Save small source excerpts and final URLs for each locale.
- **TC-19** Verify valid TLS, direct locale routes, fragments and explicit Kazakh (`/?lang=kk`), all same-origin assets, the uploaded file list, and absence of mixed content. Check desktop and mobile. In a clean browser session, record provider validation requests and cookies separately from site behavior. Confirm that a successful response served portfolio content. [InfinityFree browser validation guidance](https://forum.infinityfree.com/t/browser-security-system-features-and-limitations/49353)
- **TC-16** Take three cold-cache mobile-profile samples per locale. Use 390 × 844 CSS px, 150 ms latency, 200,000 B/s down, 93,750 B/s up, and 4× CPU slowdown where available. Record browser version, each transfer and LCP sample, and observed provider overhead. Compare first-party transfer with 500 KiB and median LCP with 2.5 s. Capture first-visit provider validation separately so a challenge page cannot be measured as the portfolio.

## Provider redirect and language restoration

1. On the actual HTTPS origin, use a clean browser profile with scripting and cookies enabled. Record the navigation URL sequence for a first visit, including any provider-added parameters.
2. Save Russian or English using the visible selector. Record the stored locale code and visit the bare root in a fresh navigation. Record the resulting URL and page language.
3. In the same test profile, if the provider issued a validation cookie, remove only that cookie while keeping local storage intact, then repeat the bare-root visit. Inspect the redirect chain, final page, and saved code. Repeat for the other saved language if a provider redirect can be observed.
4. Run controls for `/?lang=kk`, an unrelated query, a recognized fragment, reload, and Back. Record the URLs and outcomes. If the provider redirect does not occur with the key retained, mark that combination unverified.
5. Consider a narrowly scoped source change only if the hosted redirect is confirmed to prevent restoration while the key remains valid. Retain the existing local TC-21 result separately from the hosted follow-up.
