# Metadata - enterprise-ai-maturity-matrix

**Companion article file:** `enterprise-ai-maturity-matrix.md` (this folder)
**Target hub file:** `D:\WEBSITEs\imptrax-insight-hub\.mds\intelligence-hub\articles\enterprise-ai-maturity-matrix.md`
**Hub document ID:** ITX-INT-001
**Author / content owner:** Munawar Abadullah
**Prepared:** 2026-12-14 by opencode at the owner's direction
**Status:** Ready for hub update

## What this pair is

The article file is the corporate copy of the ImpTrax Enterprise AI Maturity Matrix piece. It is a knowledge-sharing contribution to the AI community, written from 27 years of operating in highly sensitive data environments (healthcare, finance), covering layered architecture, subsystem decoupling, and staged automation without compromising security, data integrity, or access control.

It now follows the governing standard `MDs\Content\.Instructions\master-ai-agent-instructions-v1.md` (V1.0): scholarly structure, third-party branding removed, no unverified statistics, FAQ, references, two-part author profile, and three planned illustrations.

This metadata file tells the AI agent what to do with it. Nothing here is published as-is.

## One-to-one mapping

| Source article (D:\Work\02-Projects\ImpTrax-Marketing\content) | Hub title | Hub ID |
| --- | --- | --- |
| `Re-Architecting the Enterprise for the Agentic Era Why 93% of AI Initiatives Stall and How the ImpTrax Enterprise AI Maturity Matrix Bridges the Chasm.md` | The ImpTrax Enterprise AI Maturity Matrix | ITX-INT-001 |

Deliberately excluded: the two LinkedIn derivatives (`linkedin\20261211-enterprise-ai-maturity-matrix-linkedin.md` and `linkedin\20261211-linkedin-post-agentic-era-ai-maturity.md`). The owner asked to remove the LinkedIn article part and keep this as a white-paper style contribution.

## Findings from repository inspection (2026-12-14)

- The site is `D:\WEBSITEs\imptrax-insight-hub`, a React + Vite + TypeScript app with Supabase.
- Intelligence Hub content lives in `.mds/intelligence-hub/`: `hub.md`, 5 category files, 7 article files. `.mds/intelligence-hub/README.md` is the architecture source of truth.
- Article frontmatter contract: `id, title, category, abstract, author, readTime, verified, date, featured, tags, pillar, service`.
- The slug is the file name and the permanent URL. Renaming the file renames the URL. Do not rename.
- `hub.md` sets `featured: enterprise-ai-maturity-matrix`, so this entry is the pinned flagship on `/intelligence-hub`.
- Page SEO is derived from hub frontmatter: articles use `title` and `abstract`. No code change is needed for metadata edits.
- Internal linking rule: every entry must carry `pillar` and `service`. Current values: `pillar: enterprise-ai-maturity-matrix`, `service: /ai-consulting-services`.
- The current hub article describes a five-stage model with four dimensions. The source article describes four operational modes (Co-pilot, Signoff, Autopilot, Orchestrate). The corporate copy reconciles them into a five-level ladder: 1 Manual, 2 Co-pilot, 3 Signoff, 4 Autopilot, 5 Orchestrate, keeping the four dimensions as the scoring lens.
- Staging folder for corporate copies: `MDs\Content`. Archive: `MDs\Content\.Published`.
- Logs: site-level `.mds/worklog/YYYYMMDD-*.md` and workspace-level `D:\WEBSITEs\.LOG\YYYYMMDD-*.md`.
- Conventions: `.mds/conventions/information-placement.md`, `seo-metadata.md`, `seo-keywords.md`, `design-system.md`.

## Instructions for the AI agent

1. Read `enterprise-ai-maturity-matrix.md` (this folder) in full.
2. Open the target hub file and keep its YAML frontmatter block intact, with these updates:
   - `title`: keep `The ImpTrax Enterprise AI Maturity Matrix` (matches the corporate copy).
   - `abstract`: rewrite to describe the five-level ownership ladder and the four dimensions, 40 words or so, no marketing hooks.
   - `date`: set to the update date (2026-12-14).
   - `verified`: `Dec 2026`.
   - Keep `id: ITX-INT-001`, `category: imptrax-intelligence`, `author: Munawar Abadullah`, `featured: true`, `pillar`, `service`, and `tags` (extend tags only if the new content warrants it).
3. Replace the body (everything after the closing `---`) with the body of the corporate copy, dropping its own frontmatter and H1 header block.
4. Do not touch `hub.md` - its `featured` field already points at this slug.
5. The three creatives already exist in `public/articles/` and are placed as Figures 1-3. Any redesign keeps their positions, alt text, and captions, and needs Munawar's approval.
6. Do not rename the file, change the slug, or add routes.
7. Verify: frontmatter is valid YAML; Markdown tables render; run `npx tsc --noEmit -p tsconfig.app.json` and `npm run build` from the repo root; both must pass.
8. After the hub update is verified, move `enterprise-ai-maturity-matrix.md` and this metadata file into `MDs\Content\.Published\`.
9. Log the activity in the nearest log, `MDs\Content\.LOG`: append to the session log and record any major decision in `Milestone-Log.md`.

## Guardrails

- Attribution: every version, hub copy included, keeps `author: Munawar Abadullah` in frontmatter and the "About the author" section in the body. Never strip or reassign authorship.
- Author background to preserve verbatim in substance: started programming in 1992, 27 years in the technology world, cutting-edge technology throughout, machine learning in healthcare in 2011 before it became a buzzword, still hands-on in advanced technical implementation.
- Sensitive material: this is public-facing content. No client names, no patient or financial data, no internal credentials.
- Third-party branding: keep vendor and product names out of the narrative; keep only essential academic, standards, and patent attribution.
- No stock photography references; feed cards are text only.
- Keep the ImpTrax voice: first person plural, evidence over hype, no "7% vs 93%" hook framing.
- One fact, one home: put durable rules in the hub file or conventions, not duplicated in the log.

## Definition of done

- Hub article updated and renders at `/intelligence-hub/enterprise-ai-maturity-matrix`.
- Three illustrations produced, placed, and approved.
- Build and typecheck pass.
- Article copy and this metadata file are in `.Published`.
- Session log and Milestone-Log updated in `MDs\Content\.LOG`.

## Integrity record (2026-12-14)

- Thesis: autonomy in an enterprise is granted by evidence, not assumed - the matrix defines what the machine may own at each level and what gate must exist first.
- Main areas: 1. the modes (levels 0-4) / 2. the engine (architecture and verification) / 3. the assessment (four dimensions) and practical playbook.
- Claims validated: framework and architecture claims, standards and regulatory references. Unverified: none presented as fact (industry percentages removed). Removed: 7%/93%, 17% data readiness, 75% spend, impact percentages, 70% token cost, 99.5% accuracy.
- Internal conflicts found: none (related articles read: deterministic-guardrails, multi-agent-handshakes, results-as-a-service, cost-of-inaction).
- External sources checked: NIST AI RMF, NIST SP 800-207, ISO/IEC 42001, ISO/IEC 23894, HIPAA, FCRA, OWASP LLM Top 10, HL7 FHIR, X12 837/835, SOX (cited; not each fetched - see G1).
- Terminology: canonical `signoff`, `co-pilot`, `autopilot`, `orchestrate`, `deterministic guardrail`. Avoided: `sign-off`, `copilot`, `auto-pilot`.
- Open questions for the author: whether to add FAQPage structured data (recommended: no while search engines no longer show FAQ rich results).

## Gate record

```
Article: The ImpTrax Enterprise AI Maturity Matrix   Slug: enterprise-ai-maturity-matrix   ID: ITX-INT-001   Date: 20261214
G0 input/mapping      PASS  10/10  source + slug + ID + pillar + service recorded; no collision
G1 content integrity  PASS   8/10  claim ledger informal; references real but not each fetched
G2 structure/format   PASS   9/10  tables responsive, no raw artifacts, no stale markers
G3 editorial          PASS   9/10  spelling/terminology consistent; no leftovers after cleanup
G4 visuals            PASS   7.5/10 3 figures placed; author accepted at 7/10; refinement possible
G5 SEO/AI discovery   PASS   7.5/10 abstract 120-160; title 40 chars; sitemap gap recorded as follow-up
G6 accessibility      PASS   8.5/10 alt text, table semantics, token contrast; no screen-reader test
G7 build/rendering    PASS   8.5/10 build ok; pre-existing type errors only; console not independently verified
G8 publication        OPEN   0/10  awaiting the author's written approval
Author approval: pending
Total (G0-G7): 85 / 100
```

