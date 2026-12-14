# Metadata - deterministic-guardrails

**Companion article file:** `deterministic-guardrails.md` (this folder)
**Target hub file:** `D:\WEBSITEs\imptrax-insight-hub\.mds\intelligence-hub\articles\deterministic-guardrails.md`
**Hub document ID:** ITX-ARCH-001
**Author / content owner:** Munawar Abadullah
**Prepared:** 2026-12-14 by opencode at the owner's direction
**Status:** Applied to hub, scored, awaiting author approval

## What this pair is

The corporate copy of "Deterministic Guardrails Around Non-Deterministic Models": contracts at the boundary, deterministic gates before every commit, staged autonomy, and a replayable trace. It follows `master-ai-agent-instructions-v1.md`, Enhancement 1 (`content-integrity-and-cross-reference.md`), and Enhancement 2 (`visual-production-standard.md`).

## One-to-one mapping

| Source | Hub title | Hub ID |
| --- | --- | --- |
| Existing hub article + ImpTrax house architecture (guardrail discipline, maturity pillar) | Deterministic Guardrails Around Non-Deterministic Models | ITX-ARCH-001 |

## Instructions for the AI agent

1. The article is applied to the hub file; read it there and in this folder.
2. Three creatives live in `public/articles/`: `imptrax-guardrails-three-layers.svg` (Figure 1), `imptrax-guardrails-decision-trace.svg` (Figure 2), `imptrax-guardrails-staged-autonomy.svg` (Figure 3). Redesigns keep their positions, alt text, and captions, and need Munawar's approval.
3. Do not rename the file or slug.
4. Verify with `npx tsc --noEmit -p tsconfig.app.json` (changed files only) and `npm run build`.
5. On approval: move this article copy and this metadata file to `.Published`, then update `MDs\Content\.LOG` (session log + Milestone-Log).

## Integrity record (2026-12-14)

- Thesis: reliability belongs to the system around the model, not the model.
- Main areas: 1. the three guardrail layers / 2. staged autonomy by gate configuration / 3. the audit trace.
- Claims validated: architecture claims, standards references (NIST AI RMF, NIST SP 800-207, ISO/IEC 42001, ISO/IEC 23894, OWASP LLM Top 10, Meyer 1992, HIPAA, FCRA, HL7 FHIR). No unverified statistics presented as fact.
- Internal conflicts: none. Related articles read: enterprise-ai-maturity-matrix, multi-agent-handshakes, results-as-a-service, cost-of-inaction.
- Terminology: `signoff`, `autopilot`, `orchestrate`, `deterministic guardrail`, `verifier`. Avoided: `sign-off`, `copilot`, `auto-pilot`.
- Open questions: none for this article; FAQPage schema deliberately omitted (search engines no longer show FAQ rich results).

## Gate record

```
Article: Deterministic Guardrails Around Non-Deterministic Models   Slug: deterministic-guardrails   ID: ITX-ARCH-001   Date: 20261214
G0 input/mapping      PASS  10/10  source, slug, ID, pillar, service recorded
G1 content integrity  PASS   8.5/10 internal cross-reference done; references real but not each fetched
G2 structure/format   PASS   9/10  table responsive; no raw artifacts; frontmatter valid
G3 editorial          PASS   8.5/10 consistent terminology; author profile two-part
G4 visuals            PASS   7.5/10 3 figures placed with alt text and captions; approval pending
G5 SEO/AI discovery   PASS   8/10  abstract trimmed; JSON-LD from template; sitemap gap recorded
G6 accessibility      PASS   8.5/10 alt text, table semantics, token contrast; no screen-reader test
G7 build/rendering    PASS   8.5/10 npm run build succeeds; console not independently verified
G8 publication        OPEN   0/10  awaiting author approval
Author approval: pending
Total (G0-G7): 86 / 100
```
