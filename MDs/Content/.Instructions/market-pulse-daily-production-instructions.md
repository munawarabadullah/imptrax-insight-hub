# Market Pulse Daily Production Instructions

**Companion to** `market-pulse-editor-instructions.md`. Created 2026-12-14.
**Author / content owner:** Munawar Abadullah

How to produce one or more Market Pulse dispatches every day, each with its own SEO theme, without two pages competing for the same search.

## 1. Daily cadence

- Default: **1 dispatch per day**. The owner may authorize more ("multiples").
- Every dispatch owns **exactly one SEO theme** and **one primary SEO target** (a keyword, keyphrase, or statement). Two posts on the same day must target different intents, never the same phrase.
- Hard cap without explicit instruction: 3 dispatches per day. More than that dilutes quality and internal links.
- Each dispatch = one page = one permanent slug. A dispatch is never "updated in place" into a different theme; a changed theme means a new page and a v2 note on the old one.

## 2. What an SEO theme is

A theme is the question the page answers, stated as a sentence, plus the phrase people would search to find it.

Examples:

- "How do I govern an AI agent that has its own email account?" -> target: `AI agent email access governance`
- "What should a denial-prevention pipeline log for each claim?" -> target: `denial prevention audit trail`
- "Is 32 GB enough for local AI development?" -> target: `32 GB RAM local AI development`

The theme must be answerable in 1,100-1,300 words and must connect to at least one ImpTrax concept and at least one product or service.

## 3. Where themes come from (mine every day)

1. **Today's news** (3-5 verified items) - the Market Pulse staple.
2. **Common questions** - People Also Ask, search suggestions, community threads, support questions, sales objections. This is how a page earns organic traffic: it answers what people actually ask about AI automation, data, LLMs, machine learning, healthcare, fintech, startups.
3. **Our concepts** - each concept paper has stages and dimensions that generate "how do I..." questions.
4. **Our products and services** - each service page has a question it answers; a dispatch can answer the long-tail version and link to it.
5. **Gaps found by the weekly audit** - intents with impressions but no page.

## 4. The SEO target contract (per dispatch)

Before writing, the agent fills this in the post metadata:

```yaml
seo-theme: <the question, as a sentence>
seo-target: <primary keyword / keyphrase / statement>
seo-secondary: <3-6 semantic variants>
seo-intent: informational | commercial | navigational | transactional
seo-audience: <who asks this>
must-answer: <3-6 sub-questions the page must answer>
concept: <ImpTrax framework stressed / validated>
services: /<service-1>, /<service-2>
slug: <permanent slug>
```

## 5. The SEO Target Registry (no conflicts allowed)

The registry is `.SEO\SEO-Target-Registry.md` in this folder. It extends the route-level keyword map at `.mds/conventions/seo-keywords.md` to hub articles and Market Pulse dispatches.

Protocol for every dispatch:

1. **CHECK** - read the registry and the route keyword map before choosing a target.
2. **TEST** - a conflict exists if any of these is true:
   - the exact primary target already appears (any status);
   - one target contains the other as a phrase and the intent is the same;
   - the same intent plus the same subject (e.g., two "agent identity" informational pages);
   - 60% or more of the secondary terms overlap AND the must-answer questions overlap.
3. **RESOLVE** - if conflicted: sharpen the angle, change the intent (commercial vs informational), merge into the existing page, or reserve the theme for a later v2. Never ship a near-duplicate.
4. **CLAIM** - add the row (status `claimed`) before writing.
5. **UPDATE** - on publication set `published` with the slug and date; on retirement set `retired` and point to the successor.

## 6. Uniqueness rules

- One primary target, one page, forever. The route map rule "never target the same keyword on two routes" now applies to hub pages too.
- Every page must answer a question no sibling answers, and say so in its first 100 words.
- If two pages end up similar, one becomes canonical for the theme and the other is retired or repointed.
- Internal links between siblings are good; duplicated targets are not.

## 7. The daily workflow

1. Gather 3-5 verified news items (or the chosen question source) with dates and sources.
2. Draft the theme sentence and candidate target.
3. Run CHECK / TEST against the registry and the keyword map.
4. Claim the target row.
5. Map the theme to one ImpTrax concept and at least one product or service.
6. Select 1-3 existing hub articles for hub-and-spoke links.
7. Write 1,100-1,300 words per `market-pulse-editor-instructions.md`.
8. Produce the header creative and the next-version brief.
9. Run the gate (G0-G9) in `production-ready-gate-checklist.md`.
10. Publish to the hub; update `.SEO\SEO-Target-Registry.md` (status `published`), `public/sitemap.xml`, `scripts/_route_list.json`.
11. Log in `MDs\Content\.LOG` (session + milestone).

## 8. Weekly SEO audit

Once a week, the agent re-audits:

- Registry rows marked `claimed` but never published (stale claims older than 14 days are released).
- Published pages whose primary target overlaps another page (cannibalization test in section 5.2).
- Sitemap and route list versus registry: every published slug present, every present slug registered.
- Pages with no internal links in or out (orphans).
- The route keyword map: any route changed since the last audit.
- Record the audit result in the Milestone-Log.

## 9. Slug rules for daily posts

- Permanent, topic-based, lowercase, hyphenated. No dates, no "daily", no numbers that imply an edition.
- The slug states the theme: `the-agent-gets-an-identity`, not `market-pulse-2026-12-14`.
- Once published, the slug never changes; a redirected rename needs owner approval.

## 10. Verification checklist

- [ ] Theme sentence and primary target written.
- [ ] Registry checked, tested, and claimed before writing.
- [ ] No conflict with the route keyword map or another hub page.
- [ ] Concept + at least one product or service connected.
- [ ] 1-3 hub-and-spoke links, 2+ service links.
- [ ] 1,100-1,300 words.
- [ ] Gate G0-G9 passed with evidence.
- [ ] Registry set to `published`; sitemap and route list updated; logs written.
