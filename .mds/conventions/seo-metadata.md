# SEO Metadata: Where Each Value Comes From

This is the contract for every page's metadata. When you need to change a title, a description, a canonical, or a social tag, this file tells you the one place to edit.

## Per-route metadata

`src/components/RouteSEO.tsx` is the central layer:

- It holds `ROUTE_SEO`, a map of route path to `title` and `description`.
- It runs on every navigation (mounted once in `App.tsx`, inside the router).
- It always sets: self-referencing absolute `canonical`, `og:url`, and mirrored `og:title`, `og:description`, `twitter:title`, `twitter:description`.
- If a route has a `title` or `description` in the map, that value wins over whatever the page set.
- If a route has no entry field, the page's own `useEffect` value is mirrored instead.
- Paths under `/intelligence-hub` use prefix matching: each hub page sets its own title and description (they depend on content files), and RouteSEO mirrors them.

Rules:

1. To change a page's title or description, edit its entry in `ROUTE_SEO`. Do not hunt through the page file.
2. Titles: 50 to 60 characters, primary keyword first, brand last. Descriptions: 120 to 160 characters, unique per page.
3. Never add a route to the app without deciding its metadata. Unknown paths fall back to the 404 metadata.
4. Canonicals are derived from the live path, so a renamed route changes its canonical automatically. If a route is renamed, redirect the old URL.

## Site-wide defaults

`index.html` holds only what applies to the whole site:

- Default title and description (replaced per route at runtime).
- `robots`, `googlebot` directives.
- Organization JSON-LD (name, logo, contact, sameAs).
- Default Open Graph and Twitter tags, including `og:image`.

## Content-driven pages

Intelligence Hub pages derive title and description from `.mds/intelligence-hub/` frontmatter:

- Hub and category pages: `hub.md` and `categories/*.md` (`description` field).
- Articles: `articles/*.md` (`title` and `abstract` fields).

Editing the Markdown changes the page metadata. No code change needed.

## Structured data

- Organization: `index.html`, site-wide.
- BreadcrumbList and CollectionPage: hub and category pages (`src/pages/IntelligenceHub.tsx`).
- Article and BreadcrumbList: article pages (`src/pages/IntelligenceArticle.tsx`).

Per-page `Service` and `FAQPage` schema does not exist yet. It belongs in each page's JSX as JSON-LD, or centrally if a pattern emerges.

## Known open items

- No dedicated 1200x630 Open Graph image exists; the emblem is the stopgap.
- `/real-estate-Property-Analysis-With-AI` contains capitals. Renaming requires redirects and owner approval.
- `/ai-pluse/ai-prompts-library` redirects to `/ai-plus/ai-prompts-library` (typo fixed 2026-12-13).
