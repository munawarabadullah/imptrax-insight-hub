# Content Integrity and Cross-Reference Standard

**Enhancement 1** - companion to `master-ai-agent-instructions-v1.md` (V1.0, section 3). Created 2026-12-14.
**Author / content owner:** Munawar Abadullah

This standard answers one question: how does the agent know that what it is about to publish is *ours, correct, and aligned* - before a single visual is drawn?

The order is fixed. Integrity first, formatting second, visuals third, SEO fourth. An article that fails this stage never reaches the gate.

## 1. Context extraction (before writing)

From the raw input (voice notes, transcripts, drafts, or an existing hub article), extract and write down:

1. **Thesis** - the one sentence the article proves.
2. **Audience** - who acts on it (CEO, CTO, CFO, clinician, engineer).
3. **Intended contribution** - what the reader learns that they cannot get from a summary elsewhere.
4. **Main areas** - exactly three conceptual areas the article will develop (see `visual-production-standard.md` section 4).
5. **Claims** - every material statement, including experience claims ("we have operated X"), technical claims, numbers, and named frameworks.

If the intended meaning of the raw input is genuinely ambiguous, ask the author. Do not guess.

## 2. Claim ledger

Every material claim gets one row:

| Claim | Type | Evidence | Status |
| --- | --- | --- | --- |
| ... | fact / experience / framework / hypothesis / opinion | source or "author input" | validated / unverified / contradicted |

Rules:

- A **fact** needs a primary source (official documentation, standard, paper, patent, regulator publication).
- An **experience claim** must come from the author's own record. Never invent achievements, clients, dates, or outcomes.
- A **framework** is either ours (ImpTrax / Munawar) or someone else's, attributed.
- A **hypothesis** stays labeled as one ("working hypothesis", "we expect").
- **Numbers** without a verifiable source are removed, or replaced with a qualitative statement. Never keep a percentage because it sounds persuasive.

## 3. Internal cross-reference (our own corpus)

Before finalizing, read the related articles in `.mds/intelligence-hub/articles/` - same category first, then everything sharing the same `pillar`.

Check:

1. **Terminology** - one name per concept across articles (for example "signoff", "autopilot", "orchestrate", "deterministic guardrail"). A new synonym is a defect unless it is defined.
2. **Consistency** - the article must not contradict a definition, a level, or a claim published in another article.
3. **No duplication** - if a sibling article owns a topic, summarize one paragraph and link, instead of repeating it.
4. **Pillar fit** - the article must strengthen its pillar article, not compete with it.
5. **Gaps** - if a concept is missing from the corpus, note it as a future article, not a tangent.

If our own sources disagree, STOP and escalate to Munawar with both versions. Never silently pick one.

## 4. External validation

- Cross-check technical concepts against credible sources independent of the raw input.
- Ask, for each significant claim: is it correct, is it still current, is there a competing interpretation, what are its limits?
- Never fabricate a citation, DOI, ISBN, URL, author, or date. A reference that cannot be verified is removed.
- Distinguish clearly: established industry knowledge / existing research / Munawar's interpretation / new contribution.

## 5. Alignment with ImpTrax frameworks

Every article must be consistent with the house positions:

- Determinism outside the model; probabilistic AI never writes directly to a financial or clinical ledger.
- Autonomy is earned by a proven verification gate, never assumed.
- Governance, audit, least privilege, and reversibility are design requirements, not add-ons.
- No competitor bashing and no vendor promotion. Describe the mechanism, not the brand.
- Honesty about limits, and no certainty that the evidence does not support.

If an article's claim conflicts with these positions, the article changes or the author decides. The agent does not.

## 6. Terminology ledger

Keep a short list at the top of the working draft:

- **Canonical term** - the one spelling used everywhere.
- **Avoid** - the variants that must not appear.
- **Acronyms** - expanded on first use, then used consistently.

Check the final text against the ledger with a search, including case-insensitive variants and common misspellings (for example "revenue-cycle" vs "revenue cycle" in headings, "sign-off" vs "signoff").

## 7. Mistake sweep (fat-finger audit)

Read the finished text once with only this question in mind: *what is wrong here?*

- Numbers, dates, units, and version numbers.
- Names and titles of people, products, and standards.
- Acronyms expanded correctly.
- Level numbers match the framework (0 manual, 1 co-pilot, 2 signoff, 3 autopilot, 4 orchestrate).
- Table rows match their headers; every row has every cell.
- No leftover placeholders, TODOs, lorem text, or commentary addressed to the author inside the article.
- Spelling and grammar, in headings as well as paragraphs.

## 8. Integrity record (required output)

Attach to the article's metadata file:

```
## Integrity record
- Thesis: ...
- Main areas: 1 ... / 2 ... / 3 ...
- Claims validated: n   unverified: n   removed: n
- Internal conflicts found: none | list
- External sources checked: list
- Terminology: canonical terms and avoided variants
- Open questions for the author: none | list
```

## 9. Verification checklist

- [ ] Context extracted (thesis, audience, contribution, 3 main areas, claims).
- [ ] Claim ledger complete; no unverified number presented as fact.
- [ ] Related hub articles read; terminology consistent; no contradictions.
- [ ] External sources checked; no fabricated references.
- [ ] House positions respected.
- [ ] Terminology ledger checked against the final text.
- [ ] Mistake sweep done on headings, tables, and body.
- [ ] Integrity record written.
- [ ] Any conflict escalated instead of silently resolved.

Only when every box is checked may the article move to formatting.
