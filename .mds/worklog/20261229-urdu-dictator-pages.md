# 2026-12-29: Urdu Dictator product cluster published

## Projects
- `D:\WEBSITEs\imptrax-insight-hub` (imptrax.com source of record)

## Actor
- opencode (deepseek-v4.1-flash) at the owner's direction

## Source
- Drop: `C:\Users\Munawar\Downloads\SHAREDFolder\ImpTrax-Website-Urudu-Dictator-1`
- Staged at: `.PLAN-Files/Inbox/V3-urdu-dictator/` (version V3; original zip + AI-AGENT-INSTRUCTIONS.txt kept under `source/`)
- Category: product / free-app cluster → top-level product folder `/urdu-dictator` with 6 child pages.

## What changed

### New routes (7)
- `/urdu-dictator` — product home
- `/urdu-dictator/urdu-voice-typing-windows`
- `/urdu-dictator/urdu-speech-to-text-offline`
- `/urdu-dictator/urdu-english-mixed-dictation`
- `/urdu-dictator/best-urdu-voice-typing-apps-pc`
- `/urdu-dictator/faq`
- `/urdu-dictator/urdu-voice-typing-for-diaspora-and-students`

### New files
- `src/pages/urdu-dictator/UrduDictatorShell.tsx` — native Header/Footer shell, breadcrumb, JSON-LD script, SPA link interception, scroll-to-top.
- `src/pages/urdu-dictator/UrduDictatorPage.tsx` — slug → page lookup.
- `src/pages/urdu-dictator/urduDictatorData.ts` — 7 pages' titles, descriptions, canonicals, OG metadata, JSON-LD and raw HTML imports.
- `src/pages/urdu-dictator/urduDictator.css` — scoped `.ud-page` styles bound to site tokens (Action Blue, hairline borders, single hero gradient, solid-blue CTA, Noto Nastaliq Urdu subset, 8 px radius buttons, reduced motion, mobile-safe grid tracks).
- `src/pages/urdu-dictator/content/*.html` — 7 cleaned `<main>` fragments (reference copy minus its own header/footer).
- `public/urdu-dictator/assets/*` — 12 assets (app screenshots, logo/emblem, architect photo, icon, Noto Nastaliq subset, OG image).

### Modified files
- `src/App.tsx`: imports `UrduDictatorPage`; registers 7 routes before the catch-all.
- `src/components/Header.tsx`: top-level **Products** mega-menu (3rd item: Home · Consulting · Industries · Products · Resources · Contact) with `ImpTrax Products` → `Urdu Dictator` (`/urdu-dictator`), active state on `/urdu-dictator*`; mobile Products accordion; search index entry. Resources menu restored to its 3-column layout.
- `src/components/Footer.tsx`: "Urdu Dictator (Free App)" appended to Company column.
- `src/components/RouteSEO.tsx`: 7 route entries; optional `ogType`/`ogImage`/`ogImageAlt`; defaults keep other routes unchanged; canonical now uses the normalised no-trailing-slash path; sets og:type/site_name/image/alt and twitter:card/site/image/alt.
- `public/sitemap.xml`: 7 URLs added (75 total), lastmod 2026-12-29, priority 0.9 root / 0.7 children.
- `LLMs.txt`: Urdu Dictator overview, page list, implementation notes.

### URL normalisation
- All reference trailing-slash URLs (`/urdu-dictator/…/`) normalised to no trailing slash in routes, internal links, canonicals, OG URLs, JSON-LD and sitemap.
- Content asset URLs rewritten to `/urdu-dictator/assets/...`; downloaded/contact links kept exact from the brief.

### SEO
- Titles/descriptions from `content/*.md`; unique per page; OG image 1200×630 at `/urdu-dictator/assets/og-urdu-dictator.png`.
- Per-page JSON-LD from content source: Organization, BreadcrumbList, SoftwareApplication + WebPage (main) / HowTo (setup) / Article (offline, mixed, comparison, diaspora) / FAQPage (FAQ and main).
- robots.txt unchanged (already allows all and references sitemap).

## Verification
- `npm run build` passed (1931 modules, built in 17.5s; existing >1000 kB chunk warning only).
- All 7 routes + `/urdu-dictator/` render in the Vite dev app: unique titles, correct canonical, og:type website/article, OG/Twitter image, robots index/follow, one H1, no images missing alt, JSON-LD valid.
- Header active state, Products dropdown → Urdu Dictator, mobile Products accordion, footer link and SPA internal navigation verified in browser.
- Mobile 390 px: `document.documentElement.scrollWidth` 375 ≤ 390 on all 7 pages (no horizontal overflow).
- Staging checker passed for all fragments; staged sitemap validated (75 URLs, no duplicates).

## Notes
- Static reference pages are not placed in `public/`; native routes are the single source.
- `.LOG/` run log is local (git-ignored by `*.log`/Windows case matching); durable record is this worklog.
