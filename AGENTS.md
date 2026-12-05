# Repository instructions

## Scope

- This repository is Amirlan Akhmetzhan’s individual TSIS #01 project. The current authorization covers local implementation and verification. Deploy or submit only when requested for the corresponding stage.
- Read [requirements](docs/requirements.md), [design](docs/design.md), [content inventory](docs/content-inventory.md), [privacy](docs/privacy.md), [traceability](docs/traceability.md), and [implementation notes](docs/implementation.md) before changing project scope or content.
- Keep engineering documentation in English. Maintain complete Kazakh, Russian, and English versions of public content and interface strings. Preserve UTF-8 and use stable section and documentation IDs.
- Keep responses brief and direct. Report the result and any material limitations.

## Commands and conventions

- Run `git status --short` from the repository root to inspect changes and `git diff --check` to check tracked edits for whitespace issues. Review new Markdown files directly.
- Run `python -m http.server 8765 --bind 127.0.0.1 --directory site` for local preview. Run `node --check site/assets/js/locale.js` to check script syntax when Node.js is available. The site requires no build step.
- Keep shared asset paths document-relative. Retain the same semantic sections and fragment IDs in `site/index.html`, `site/ru/index.html`, and `site/en/index.html`. Update every affected locale and its content inventory entries together.
- Build an original static website in semantic HTML5, CSS3, and vanilla JavaScript. Use free InfinityFree HTTPS hosting, local assets, shared styling, and accessible HTML navigation. Keep dependencies, paid services, authentication, databases, analytics, and form collection out of the current scope.
- Keep FR, NFR, US, AC, TC, BL, and CP identifiers stable. Update affected references and test mappings when changing behavior. Record meaningful commits as implementation proceeds.

## Acceptance and evidence

- Use the requirement-by-requirement acceptance and test plan in [traceability.md](docs/traceability.md). Include all locale paths, mobile and desktop use, keyboard navigation, reduced motion, links, and public HTTPS when those checks are available.
- Review owner-supplied claims, every translation, licenses, and all public assets. A portrait requires recorded owner consent and cleared rights. Keep private data and secrets out of source, prompts, submissions, and hosting uploads.
- Record actual test evidence, instructor decisions, and dates. Keep every checkpoint pending until it occurs and the outcome is recorded. Record a test result only after an actual run or a documented applicability decision.
- Preserve the first usable snapshot and initial prompt in the implementation record. Keep meaningful AI exchanges and distinguish suggestions from verified decisions and actual evidence.
