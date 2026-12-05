# GitHub publication audit

**Date** 2026-12-05, Asia/Qyzylorda. **Scope** The public branch, its full reachable project history, the tracked assets and evidence, and the InfinityFree upload root.

## History cleanup

The earlier audit found a personal address in both identity fields of the T7 commit. The unpublished history now uses Amirlan's verified GitHub no-reply address for every author and committer. The cleanup preserved all original commit messages, author and committer dates and time zones, and source trees. The first four commits kept their IDs. The T7 commit and its descendant received new IDs.

| Before | After | Commit |
| --- | --- | --- |
| `1e10bd0` | `1e10bd0` | Establish portfolio baseline with approved contact links |
| `afff303` | `afff303` | Clarify locale persistence when browser storage is unavailable |
| `8717044` | `8717044` | Record debugging regressions and close verified defects |
| `c9cb4ce` | `c9cb4ce` | Refactor locale routing and shared portfolio presentation |
| `e03a681a18710268829e71aa41cbcc15003d971f` | `3a04bd3a8fb17b301c89ccbe4e812c90ef81ecd8` | Apply approved T7 review decisions and protect test evidence |
| `2e4e4c9f2df540b7900567481a93cb2084f8de2f` | `d27caf29c221deeb164ca408a9f6d53e4170161e` | Document GitHub publication audit and asset rights |

The pre-cleanup branch is preserved in a verified Git bundle outside the repository. The backup directory is restricted to the local user. The bundle and its original identity metadata are private.

## Publication checks

| Check | Observed result |
| --- | --- |
| Complete source and evidence | Three static pages, the shared site assets, README, AGENTS, requirements, editable Mermaid and SVG designs, traceability, original snapshot, evidence, debugging and refactoring records, confirmed T7 decisions, and a [rights and asset notice](../LICENSE.md) are present. |
| Git, secrets, and private identifiers | The candidate uses the verified no-reply email in every reachable commit. The scan checked tracked paths and historical blob versions, including the snapshot's 19 entries, for private keys, credential strings, token signatures, private email and phone patterns, and user-specific paths. No unresolved matches were found. |
| Portrait and screenshot metadata | The two WebP derivatives contain only image-related chunks. Nineteen PNG screenshot entries, representing 15 distinct images, and both historical favicon versions had no text, timestamp, or EXIF chunks. The original photograph is outside the repository and snapshot. |
| Screenshot content | All 15 distinct screenshots decoded and produced readable OCR output. A targeted text scan of that output found no email, private phone, credential signature, or local-profile path. OCR supplements the source and metadata checks. |
| Portrait rights | Amirlan confirmed that he holds the necessary image rights or permission and approved public GitHub distribution of the metadata-checked portrait derivatives and portfolio screenshots. [Asset register](content-inventory.md#asset-and-external-source-register) |
| Publication target | The authenticated account has access to the requested public repository. The remote branch and tag listing was empty before publication, and GitHub Pages was disabled. Only the cleaned project branch is in scope for the push. |
| InfinityFree | The eight-file `site/` upload root remains unchanged. Its four local entry routes and referenced assets passed the local check. Final metadata, actual HTTPS, and other hosted tests remain pending. [InfinityFree release procedure](infinityfree-release.md) |

Owner content review, independent participant testing, remaining browser coverage, external profile verification, and teacher checkpoints retain the statuses in the [traceability matrix](traceability.md). No hosting deployment is part of repository publication.
