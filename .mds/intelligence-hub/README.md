# Intelligence Hub Architecture

The Intelligence Hub is ImpTrax's publishing gateway at `/intelligence-hub`. It aggregates daily dispatches, flagship methodology, and technical specifications across specialized verticals while keeping the root domain reserved for commercial conversion pages.

This document is the architectural source of truth. All hub copy, categories, and articles live in this `.mds` folder as Markdown with frontmatter, never hardcoded in the React source.

## 1. URL Architecture

Nested under the hub, with flat article slugs.

| Level | Pattern | Example |
| --- | --- | --- |
| Master gateway | `/intelligence-hub` | https://www.imptrax.com/intelligence-hub |
| Vertical (category view) | `/intelligence-hub/[category-slug]` | `/intelligence-hub/imptrax-architecture` |
| Individual entry | `/intelligence-hub/[article-slug]` | `/intelligence-hub/deterministic-guardrails-hospital-rcm` |

### Why nested under /intelligence-hub/

- Topical Authority Clustering: Google and AI engines treat a shared directory path as a unified knowledge graph. Strong healthcare entries lift the AI architecture entries because they share one parent hub.
- Clean separation from commercial pages: `/`, `/ai-consulting`, `/banking-solutions`, and the rest of the root domain stay reserved for high-intent conversion. No keyword cannibalization between service offerings and publications.
- Maintainability: one content tree, one route family, one SEO surface.

### Why articles stay flat (two levels deep)

- Shorter URLs get higher crawl priority and cleaner citations in AI answer engines.
- An entry can appear under multiple verticals on the front end via tags and filters without ever creating a duplicate URL or a broken link after re-categorization.
- The category of an entry is data (frontmatter), not path. Moving an entry between verticals never changes its URL.

### Slug rules

- Lowercase only, hyphen separated. Never capital letters: mixed case splits duplicate content across servers and inbound links.
- The article slug is the file name of the Markdown file, minus the extension.
- Slugs are permanent. If an entry is retired, keep the file and mark it, or redirect.

## 2. Taxonomy

Four streams plus the proprietary intelligence vertical. Categories are files in `categories/`, ordered by the `order` field.

| Category slug | Purpose | Target reader |
| --- | --- | --- |
| `imptrax-intelligence` | Proprietary frameworks, canonical methodologies, executive briefings | CEOs, Managing Directors |
| `imptrax-architecture` | Deep systems engineering, deterministic guardrails, multi-agent patterns, legacy integration | CTOs, VPs Engineering |
| `blueprints` | Step-by-step specifications, schemas, teardowns, deployment playbooks | Technical leads |
| `healthcare-intelligence` | Revenue cycle, coding, denial prevention, payer compliance | Hospital CFOs, RCM Directors |
| `ai-business` | Enterprise ROI modeling, cost-of-inaction, operational restructuring | CFOs, COOs, investors |
| `market-pulse` | Daily AI and market signals mapped to ImpTrax frameworks, with a path to a relevant service | CEOs, CTOs, CIOs, revenue and risk leaders |

## 3. File Format Contract

Every Markdown file starts with YAML-style frontmatter between `---` fences.

`hub.md`:

```yaml
title: ImpTrax Intelligence Hub
subhead: ...
description: ...
featured: article-slug
```

`categories/[slug].md`:

```yaml
slug: imptrax-intelligence
name: ImpTrax Intelligence
purpose: ...
description: ...
order: 1
```

`articles/[slug].md`:

```yaml
id: ITX-INT-001
title: ...
category: imptrax-intelligence
abstract: 40-word executive summary
author: Munawar Abadullah
readTime: 6 min spec
verified: Dec 2026
date: 2026-12-01
featured: false
tags: revenue-cycle, icd-10
```

The `slug` of an article is its file name. The `category` must match a category file's `slug`. The `tags` field is optional, comma separated.

## 4. Rendering Rules

- `/intelligence-hub` renders the hub document, a sticky pillar filter bar, the pinned flagship entry (`featured` in `hub.md`), and the structured feed of all entries, newest first.
- `/intelligence-hub/[category-slug]` is the same page filtered to one vertical, with the filter bar reflecting the active vertical.
- `/intelligence-hub/[article-slug]` renders one entry: breadcrumb, document ID and vertical tag, title, metadata footer, rendered Markdown body, then links back to its pillar and to a commercial service page.
- Feed cards never use stock photography. Each card shows document ID and vertical tag, title, the abstract, and the metadata footer.

## 5. Structured Data

- `BreadcrumbList` on every hub page: Home > Intelligence Hub > [Vertical] > [Document Title].
- `CollectionPage` on the hub landing page and on each vertical view.
- `Article` on individual entries, with `author`, `datePublished`, and `publisher`.

## 6. Internal Linking Rule

Every entry links back to at least one canonical pillar page in ImpTrax Intelligence and one commercial service page on the root domain. The article template enforces this through the `pillar` and `service` frontmatter fields.

## 7. Adding Content

1. Write a new Markdown file in `articles/` with the frontmatter contract above.
2. Use a lowercase hyphenated file name; that is the permanent URL.
3. Fill `pillar` and `service` so the internal linking rule holds.
4. Run the build. The hub, category views, feeds, and sitemap pick the entry up automatically.
