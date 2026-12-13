# 2026-12-13: Consolidation from ImpTrax

## Projects
- `D:\WEBSITEs\imptrax-insight-hub` (target, source of record)
- `D:\WEBSITEs\ImpTrax` (source of the changes, to be archived)

## Actor
- opencode (deepseek-v4.1-flash) at the owner's direction

## What changed

### Site restored
- Supabase client made fail-safe (`src/integrations/supabase/client.ts`): warns instead of throwing when env vars are missing, exports a chainable stub so public pages render. Committed and pushed as `8c773bb` after syncing 10 upstream commits.

### Design cleanup (impTrax to target)
- Palette: 1019 slop-hue tokens normalized to blue/green across 42 files. Purple, indigo, cyan, pink, teal, emerald, orange, amber, yellow mapped to the brand palette. Admin status colors (Admin, Dashboard, Leads, settings, PatternCaptcha, SEOSummary) preserved. The owner's uncommitted `Plan.tsx` was not modified.
- Hardcoded hex colors fixed: FooterCTA purple gradient, Clients logo fill, RoboticProcessAutomation dot pattern, PredictiveAnalytics mint background.
- Gradient text removed: 110 instances across 28 files. Headings and labels are single color.
- Gradient icon tiles removed: 63 instances. Same-color gradients collapsed: 188.
- Embedded client logo SVGs recolored from indigo to brand blue: 20 images in `Index.tsx`.

### Buttons and links
- 15 dead controls wired: consultation and demo CTAs to `/schedule-consultation`, case study and guide CTAs to `/case-studies` or `/knowledge-base`, explore CTAs to `#solutions` anchors (added on ComplianceManagement and SoftwareDevelopmentServices), Dashboard bell to `/dashboard`, Insight newsletter opens a prefilled mailto, Header dropdown responds to click.
- 15 invisible outline buttons given `bg-transparent`.
- Footer logo linked to the home page. Internal link audit against routes: no broken links (`/contact` already redirects to `/schedule-consultation`).
- Content bug: literal `COMPANY` placeholder replaced with ImpTrax in ComplianceManagement and RiskAssessment.

### SEO
- Added `src/components/RouteSEO.tsx`: per-route title, description, self-referencing canonical, `og:url`, mirrored Open Graph and Twitter tags, and `noindex` for `/admin` and `/dashboard`. Route prefix handling for `/insight`, `/plan`, `/intelligence-hub`.
- `index.html`: `og:image` and Organization logo repointed from missing `og-image.webp`/`logo.webp` to `imptrax-emblem.png`; fake phone `+1-800-IMPTRAX` replaced with `+1-212-233-0300`; icon links updated to the emblem.
- Sitemap regenerated from real routes plus hub categories and articles: 60 URLs.

### Images
- Compressed history image (6.4 MB to 221 KB) and portrait (2.3 MB to 56 KB) copied in; reference updated to `.jpg`.
- Optimized emblem (74.9 KB) added at `/imptrax-emblem.png`.
- Lazy loading added to Leadership, OurHistory, Team, and Footer images.

### Team
- Removed the second H1 on the Team page (member name demoted to H2, title to H3). One H1 remains.

### Intelligence Hub
- Content in `.mds/intelligence-hub`: `README.md`, `hub.md`, 5 categories, 8 articles.
- Code: `src/lib/intelligenceHub.ts` (build-time loader), `src/components/Markdown.tsx`, `src/pages/IntelligenceHub.tsx`, `src/pages/IntelligenceArticle.tsx`.
- Routes `/intelligence-hub` and `/intelligence-hub/:slug`. Linked from the Header Resources menu and the Footer Company column. Existing `/insight` system untouched.
- JSON-LD: BreadcrumbList and CollectionPage on hub views, Article and BreadcrumbList on entries.

### Documentation
- `.mds/README.md`, `.mds/conventions/information-placement.md`, `.mds/conventions/seo-metadata.md` brought in and adapted.

## Why
- The owner decided to consolidate all work into the live source of record and archive the legacy folder. The live site had been blank from the Supabase environment-variable throw.

## Files touched
- `src/integrations/supabase/client.ts` (modified, committed)
- 42 page/component files (palette), 28 (gradient text), 17+ (gradients), 15+ (buttons), Header, Footer, App, index.html, sitemap
- New: `src/components/RouteSEO.tsx`, `Markdown.tsx`, `src/lib/intelligenceHub.ts`, `src/pages/IntelligenceHub.tsx`, `IntelligenceArticle.tsx`, `.mds/**`
- Owner WIP untouched: `src/pages/Plan.tsx`, `MDs/TODO/`, one SVG, `src/App.tsx` Plan route (restored after upstream sync).

## Verification
- `npx tsc --noEmit -p tsconfig.app.json`: exit 0.
- `npm run build`: success.
- Production build served on port 4174 and crawled with a headless browser over 58 routes: zero exceptions, zero console errors, exactly one H1 per page, every title, description, canonical and alt attribute present.
- Dev server running on port 8090 for visual review.
- `npm run lint` still reports pre-existing repo debt (43 errors, mostly `any` types and one `require` in generated code); no new lint class was introduced.

## Follow-ups
- Run the full route crawl against the production build and confirm zero console errors.
- Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in the host to restore auth, admin, and the contact form.
- Publish from the host to deploy.
- Archive `ImpTrax` to `.Archieve` after production verification.
- `Leads.tsx` is imported by no route (orphan page); decide whether to route it.
- `foundingDate: 2020` in Organization schema conflicts with "23 years" claims on pages; needs owner input.

## Owner decisions
- Consolidate into `imptrax-insight-hub`, archive ImpTrax afterwards.
- One step at a time, do not destroy work, do not mix codebases.
- Restore the live site.
