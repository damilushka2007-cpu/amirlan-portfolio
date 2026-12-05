# T8 InfinityFree deployment and verification

| Item | Observed release record |
| --- | --- |
| Public site | [amirlan-portfolio.free.nf](https://amirlan-portfolio.free.nf/) |
| Hosting provider | InfinityFree free static hosting |
| Deployment date | 2026-12-05, Asia/Qyzylorda. Amirlan reported that the files had been uploaded on this date. The exact upload time was not independently recorded. |
| Release verified on the host | [`da5a11e548b3d60ce5bbf15309e49c59e05a39fa`](https://github.com/damilushka2007-cpu/amirlan-portfolio/commit/da5a11e548b3d60ce5bbf15309e49c59e05a39fa). The three HTML pages and five assets matched this commit by SHA-256. |
| Locale fix pending upload | [`55b950e62f871b15deaded9e31b8d7de6155a83f`](https://github.com/damilushka2007-cpu/amirlan-portfolio/commit/55b950e62f871b15deaded9e31b8d7de6155a83f). Only `assets/js/locale.js` changed. The updated eight-file ZIP keeps `index.html` directly at its root. |
| Launch evidence | [Hosted browser results and file hashes](testing-evidence/t8/hosted-results.json) · [Desktop and mobile screenshots](testing.md#hosted-screenshots) · [Hosted security review](security-review.md#t8-hosted-security-review) |

## Hosting limitations and verification scope

- The browser validated the public certificate without an exception and negotiated TLS 1.3. Chrome reported certificate subject `free.nf`, issuer `YE2`, and validity from 2026-11-22 03:15:28 UTC to 2027-02-20 03:15:27 UTC. The three responses declared `text/html; charset=UTF-8`, and no mixed-content requests or warnings were observed in the hosted portfolio checks.
- In a clean Chrome session, the first `/` response was followed by `/aes.js` and `/?i=1`. The provider set `__test`. The challenge-to-portfolio flow took 1,724 ms in that desktop run. A fetcher without normal browser JavaScript and cookies can receive a challenge response instead of the portfolio. [InfinityFree browser validation documentation](https://forum.infinityfree.com/t/browser-security-system-features-and-limitations/49353)
- The review validated the eight public response bodies against the release and the ZIP manifest. It did not inspect the private File Manager directory listing or settings. No owner, external participant, mobile-device, or teacher sign-off was inferred from the browser runs.

## Re-upload and public retest

1. Use InfinityFree File Manager to replace `htdocs/assets/js/locale.js` with the copy in the updated `infinityfree-release.zip`. Alternatively, upload the complete ZIP using [the File Manager procedure](infinityfree-release.md#upload-in-infinityfree-file-manager).
2. Confirm the browser receives SHA-256 `74b014f721e77ea82fe3fa2d603f814f1c9f2bd0198c10aea97ed7b4f55f0da2` for `/assets/js/locale.js`. The final cache-control recheck on 2026-12-05 still received the prior release hash `cf66c5fc59e06162b55b9226f848c455ce1fd0197dfbf883f680a13cfdbc366b`.
3. Repeat the [provider redirect checks](infinityfree-release.md#provider-redirect-and-language-restoration) without overriding network responses. Retest saved Russian and English after the validation cookie is renewed, and keep TC-21 FAIL until the fixed public behavior passes.

**Updated ZIP SHA-256** `104ba0e7892e710e936450d9390b6e7d9ffd041bcbd19d47187a7cc5305cbf6b`.
