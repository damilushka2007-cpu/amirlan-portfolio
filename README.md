# amirlan-portfolio

Amirlan Akhmetzhan’s **TSIS #01 — Vibe-Coded Personal Website** presents his Information Systems studies at Kazakh-British Technical University, interests, achievements, five academic projects, and AI Developer career goal in Kazakh, Russian, and English.

**Current status** The [InfinityFree site](https://amirlan-portfolio.free.nf/) is live. The provider-redirect fix awaits re-upload and public retesting. All five teacher checkpoints remain pending. [T8 deployment record](docs/deployment.md)

## Local preview

From the repository root, run this command with Python 3.

```powershell
python -m http.server 8765 --bind 127.0.0.1 --directory site
```

Open [the local portfolio](http://127.0.0.1:8765/). The default is Kazakh. Use [explicit Kazakh](http://127.0.0.1:8765/?lang=kk), [Russian](http://127.0.0.1:8765/ru/), or [English](http://127.0.0.1:8765/en/) to open a specific language. Press Ctrl+C in the terminal to stop the server.

## Source and documentation

The three pages are [Kazakh](site/index.html), [Russian](site/ru/index.html), and [English](site/en/index.html). They share [one stylesheet](site/assets/css/site.css) and [one locale script](site/assets/js/locale.js). The site serves directly from these files without packages or a build step.

| File | Contents |
| --- | --- |
| [docs/requirements.md](docs/requirements.md) | Scope, risks, 12 functional requirements, 8 non-functional requirements, and 8 stories with 21 acceptance criteria. |
| [docs/backlog.md](docs/backlog.md) | Priorities for two iterations, checkpoint log, later deliverables, and submission requirements. |
| [docs/privacy.md](docs/privacy.md) | Data classification, privacy and ethics risks, publication checks, and portrait permission. |
| [docs/content-inventory.md](docs/content-inventory.md) | Three-language draft content, metadata, and asset and link provenance. |
| [docs/design.md](docs/design.md) | T3 architecture, responsive layout, localization, decision records, and editable sitemap, wireframes, and UML. |
| [docs/traceability.md](docs/traceability.md) | Requirements-to-design mappings and the formal test plan. |
| [docs/debugging.md](docs/debugging.md) | Defect fixes, before-and-after regression evidence, and verified source history. |
| [docs/refactoring.md](docs/refactoring.md) | Refactoring decisions and measured browser and visual comparisons. |
| [docs/implementation.md](docs/implementation.md) | Implementation, local verification, initial coding prompt, and snapshot details. |
| [docs/ai-code-review.md](docs/ai-code-review.md) | T7 recommendations and confirmed student decisions. |
| [docs/testing.md](docs/testing.md) | Test cases, browser evidence, and saved screenshots. |
| [LICENSE.md](LICENSE.md) | Rights notice and asset attribution. |
| [AGENTS.md](AGENTS.md) | Repository scope, conventions, commands, and acceptance rules for later work. |

## Release scope

The first usable repository snapshot is `snapshots/first-usable-implementation.zip`. The deployable root is `site/`, and its locale metadata targets `https://amirlan-portfolio.free.nf`. The release ZIP contains only the eight site files. [InfinityFree File Manager instructions](docs/infinityfree-release.md#upload-in-infinityfree-file-manager)

Assignment source is *Lesson 14[YV] - AI-driven Software Engineering - TSIS 01.pdf*. The final submission and deadline are documented in the [backlog](docs/backlog.md#evidence-and-submission).
