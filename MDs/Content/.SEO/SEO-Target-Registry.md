# SEO Target Registry

Operational registry for hub articles and Market Pulse dispatches. It extends the route-level keyword map at `.mds/conventions/seo-keywords.md` (which stays authoritative for routes).

**Rules:** one primary target per page, check before writing, claim before drafting, update on publication. Full protocol: `.Instructions\market-pulse-daily-production-instructions.md` section 5.

**Statuses:** `reserved` (theme queued, not claimed) · `claimed` (being written) · `published` (live) · `retired` (superseded, points to successor).

## Hub articles

| Slug | Primary SEO target | Intent | Concept | Status | Date |
| --- | --- | --- | --- | --- | --- |
| enterprise-ai-maturity-matrix | enterprise AI maturity matrix | informational | AI Maturity Matrix | published | 2026-12-14 |
| deterministic-guardrails | deterministic guardrails for AI | informational | AI Maturity Matrix | published | 2026-12-14 |
| multi-agent-handshakes | multi-agent handshake protocol | informational | AI Maturity Matrix | published | 2026-12-14 |
| cost-of-inaction | cost of inaction AI | commercial | AI Maturity Matrix | published | 2026-12-14 |
| results-as-a-service | results as a service pricing | commercial | AI Maturity Matrix | published | 2026-12-14 |
| where-rcm-dollars-leak | revenue cycle revenue leakage | informational | AI Maturity Matrix | published | 2026-12-14 |
| denial-prevention-pipeline | claim denial prevention pipeline | informational | AI Maturity Matrix | published | 2026-12-14 |
| market-pulse (category) | AI market news analysis | informational | - | published | 2026-12-14 |
| the-agent-gets-an-identity | AI agent identity governance | informational | AI Maturity Matrix | published | 2026-12-14 |
| gpt-6-3-astra-persistent-mode | GPT-6.3 Astra persistent mode | informational | AI Maturity Matrix | published | 2026-12-13 |

## Reserved themes (queue - claim before writing)

| Theme question | Candidate target | Intent | Why it is distinct | Status |
| --- | --- | --- | --- | --- |
| What identity lifecycle does an AI agent need? | AI agent access boundaries | informational | Extends ITX-MKP-001 past the news angle | reserved |
| How do I price an AI project by outcome? | outcome-based AI pricing | commercial | Distinct from `results as a service pricing` (method vs model) | reserved |
| What should I log for an autonomous agent? | agent audit trail requirements | informational | Distinct from `denial prevention audit trail` (agent vs claim) | reserved |
| How do I split a monolith for AI agents? | monolith to microservices for AI | informational | Architecture spoke | reserved |
| Is 32 GB RAM enough for local AI work? | 32 GB RAM local AI development | informational | Hardware/developer audience | reserved |

## Conflict log

| Date | Candidate | Conflict with | Resolution |
| --- | --- | --- | --- |
| 2026-12-13 | GPT-6.3 Astra persistent mode | none (unique) | Claimed and published as ITX-MKP-002 |
| 2026-12-14 | agent identity access control | the-agent-gets-an-identity (agent identity governance) | Sharpened to `AI agent access boundaries`, reserved for the spoke |
