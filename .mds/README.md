# .mds - Information Layer

This folder holds information about the ImpTrax website that must not live inside the React source: content that pages render, records of what changed and why, and the conventions that decide where new information goes.

This repository (`imptrax-insight-hub`) is the source of record for `https://www.imptrax.com`. The legacy `ImpTrax` folder was migrated here and is archived separately.

Nothing in here is imported by hand. The app reads it at build time (see `src/lib/intelligenceHub.ts`), and people read the rest.

## Layout

| Path | Holds |
| --- | --- |
| `README.md` | This index. What lives in `.mds`, and the rules for adding to it. |
| `conventions/` | How information is organized: where each kind of information belongs, and the metadata contract. |
| `worklog/` | Dated session logs: what changed in the site, which files, and why. |
| `intelligence-hub/` | Everything the Intelligence Hub pages render: hub copy, categories, articles. Its own `README.md` is the architecture source of truth. |
| `brandkit/` | Brand system record: logo, wordmark colors, palette, tokens, typography, usage rules. The page at `/brandkit` renders `src/lib/brandKit.ts`. |
| `conventions/design-system.md` | Visual rules after the 2026-12 design pass: color, gradients, typography, surfaces, motion. |
| `conventions/seo-keywords.md` | One primary keyword per route, with title and description targets. |

## Rules

1. Content that a page renders lives here as Markdown with frontmatter, never hardcoded in JSX.
2. File names are lowercase, hyphenated, and permanent once published: for hub articles the file name is the URL slug.
3. Worklog files are named `YYYYMMDD-short-description.md` and are append-only history: never rewrite an old entry, write a new one.
4. Conventions describe the system, worklogs describe what happened to it. Do not mix the two.
5. Company planning that has its own home in the marketing repository is linked, not copied (see `AGENTS.md`).
6. No secrets, API keys, credentials, or client data. Ever.

## Index

- `conventions/information-placement.md` - which kind of information goes where.
- `conventions/seo-metadata.md` - where every page's title, description, canonical, and Open Graph tags come from.
- `worklog/20261213-consolidation-from-imptrax.md` - the record of the December 2026 consolidation, design cleanup, SEO pass, and Intelligence Hub integration.
- `intelligence-hub/README.md` - Intelligence Hub URL architecture, taxonomy, and file contract.
- `brandkit/README.md` - brand system: logo, palette, tokens, typography, usage.
- `conventions/design-system.md` - the design rules enforced across the site.
- `conventions/seo-keywords.md` - the keyword map for every route.
