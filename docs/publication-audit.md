# GitHub publication audit

**Date** 2026-12-05, Asia/Qyzylorda. **Audited application baseline** `e03a681`. **Result** Public push blocked by a personal email in commit metadata and portrait distribution scope.

## Repository and privacy checks

| Check | Observed result |
| --- | --- |
| Repository contents | All three static pages and shared assets, README, AGENTS, requirements, content inventory, design, editable Mermaid and SVG sources, traceability, testing evidence, debugging and refactoring reports, confirmed AI-review decisions, and the original ZIP were present. [Rights and asset notice](../LICENSE.md) accompanies this audit. |
| Reachable history and files | Inspected five commits and 114 distinct historical blob/path combinations covering the 85 baseline tracked files. Checked commit metadata, paths, and blob bytes. Opened the original ZIP, verified its integrity, and inspected all 19 entries. |
| Secrets and phone numbers | No matches for the scanned private-key, access-token, credential-in-URL, password-literal, or private phone patterns, including the previously omitted number. These are signature and pattern checks. GitHub account credentials were never copied into the repository. |
| Email and filesystem privacy | The author and committer fields of `e03a681` contain the same personal email. The earlier commits use GitHub no-reply addresses. Four email-shaped byte sequences in PNG files were confined to compressed image data, with no matching text metadata. No user-specific filesystem path matched the scan. |
| Images and evidence | The historical WebP derivatives contained only image chunks, and the inspected PNG and favicon PNG payloads had no text, timestamp, or EXIF chunks. The tracked portraits and screenshots depicting them remain subject to the distribution decision below. The original photo was absent. |
| Workshop and public content | The documented portfolio identity, academic claims and three approved account URLs are in the public content scope. The owner’s language and project-copy review, participant tests, LinkedIn verification, and teacher checkpoints retain their existing status. |
| GitHub target | `origin` was set to the requested URL. The authenticated GitHub account had administrative access, and GitHub reported `PUBLIC` and `isEmpty: true`. Nothing was pushed. |

## Before the public push

1. Confirm public GitHub distribution rights for the WebP portrait derivatives and screenshots depicting the portrait. The approval already on record covers the portfolio website. If GitHub clearance is unavailable, the public history and evidence need a portrait-free version checked separately.
2. Preserve the existing local branch and original commits. Prepare a publication branch that replays the T7 changes with the account’s verified GitHub no-reply email for both author and committer. The replay changes that commit’s ID. The four earlier commits can remain unchanged if portrait clearance is confirmed.
3. Re-audit the exact publication branch, including commit metadata and every reachable historical asset. The login and push commands below apply only to a branch that passes the audit. The target was empty when checked. A non-fast-forward rejection would require inspecting the remote before proceeding.

## Commands after GitHub image clearance

From the repository root, create the publication branch while retaining `master` and its original history locally. Run each command only if the preceding command succeeded. This sequence assumes `master` is still the audited local branch plus the publication-preparation commit.

```powershell
$publicName = 'Amirlan Akhmetzhan'
$publicEmail = '326792145+damilushka2007-cpu@users.noreply.github.com'
git switch -c github-publication c9cb4ce
git cherry-pick --no-commit e03a681
git -c "user.name=$publicName" -c "user.email=$publicEmail" commit --reuse-message=e03a681 --reset-author
git -c "user.name=$publicName" -c "user.email=$publicEmail" cherry-pick e03a681..master
git diff --exit-code master HEAD
git log --format="%h %an <%ae> | %cn <%ce>"
```

The diff must be empty. Inspect the author and committer email for each commit to be pushed and rerun the secret, private-data and asset checks on the resulting public history. After those checks pass:

```powershell
gh auth status --hostname github.com
gh auth setup-git --hostname github.com
git push -u origin HEAD:refs/heads/master
git rev-parse HEAD
git ls-remote --exit-code origin refs/heads/master
```

Verify that the last two commands show the same commit ID. If the CLI session has expired, first run `gh auth login --hostname github.com --git-protocol https --web`.

## InfinityFree upload root

`site/` contains the eight upload files and totals 133,047 bytes. A loopback static server returned HTTP 200 and byte-identical HTML for `/`, `/?lang=kk`, `/ru/`, and `/en/`. The six relative asset references per page resolved to byte-identical files in the upload root. This is local readiness evidence. Final metadata and hosted checks require the assigned HTTPS origin. [InfinityFree release procedure](infinityfree-release.md)
