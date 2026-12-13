# Information Placement

The rule behind this table: put information where the reader who needs it will look, and where it stays correct when the code changes. Code comments rot, chat messages vanish, and JSX strings get edited by the wrong person. A file in the right spot survives.

| Kind of information | Right spot | Wrong spot |
| --- | --- | --- |
| Copy, headings, abstracts, article bodies rendered by the Intelligence Hub | `.mds/intelligence-hub/` (frontmatter or Markdown body) | hardcoded in `.tsx` |
| Intelligence Hub URL architecture, taxonomy, file contract | `.mds/intelligence-hub/README.md` | scattered comments in code |
| Page title, meta description, canonical, Open Graph | page's own `useEffect` or the route map in `src/components/RouteSEO.tsx` (see `seo-metadata.md`) | `index.html` (except true site-wide defaults) |
| What changed in the site, and why | `.mds/worklog/YYYYMMDD-*.md` | commit message alone (too short), chat (lost) |
| How the information layer itself is organized | `.mds/conventions/` | code comments |
| Business logic, validation, data contracts | inline in the source file that owns them | Markdown files |
| Company planning, offers, channel strategy | the marketing repository under `D:\Work\02-Projects\ImpTrax-Marketing\` (link from `AGENTS.md`) | copied into this repo |
| Client names, case study facts | only with written permission, in content files | anywhere speculative |
| Secrets, API keys, credentials | environment or owner's vault | anywhere in this repo |

## How to place new information

1. Ask who reads it: a build process, a developer, or a marketer.
   - Build process: `src/` (or `.mds/` when it is content, like the hub).
   - Developer: `AGENTS.md`, `.mds/conventions/`, or a code comment next to the logic.
   - Marketer or executive: `.mds/intelligence-hub/` content files.
2. Ask when it stops being true: content outlives code, notes do not. Dated, versioned facts go in `worklog/`; durable rules go in `conventions/`.
3. Never duplicate. One fact, one home, other places link to it.

## File naming

- Lowercase, hyphen separated, no spaces, no capital letters.
- Worklog: `YYYYMMDD-<what-happened>.md`, one file per working session.
- Hub articles: the slug is the file name and becomes the permanent URL. Renaming the file renames the URL.
- Categories: `<category-slug>.md`, matching the `slug` field inside.
