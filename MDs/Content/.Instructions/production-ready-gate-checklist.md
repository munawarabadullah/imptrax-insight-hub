# Production-Ready Gate Checklist

**Companion to** `master-ai-agent-instructions-v1.md` (V1.0). Created 2026-12-14.
**Author / content owner:** Munawar Abadullah

## Definition of production ready

An article is production ready only when **every gate below passes**, each pass has **recorded evidence**, and **Munawar Abadullah has approved it in writing**. A gate with no evidence is a fail. A skipped gate is a fail. Exceptions exist only with the author's written exception note in the metadata file.

The gate is identical for every article. That is the point: reproducible quality without human intervention.

## How the agent runs the gate

1. Run the gates in order G0 to G8. Do not start a later gate while an earlier one fails.
2. For each check, record evidence: file path plus line, command output, or a described inspection of the rendered page.
3. Fill the Gate Record at the end of this file.
4. On any fail: fix and re-run the gate from its start.
5. On a conflict that needs the author: stop and escalate with the evidence.

---

## G0 - Input and mapping

| # | Check | Pass criteria | How to verify |
| --- | --- | --- | --- |
| G0.1 | Source identified | The source file(s) and their location are recorded | Metadata header |
| G0.2 | Hub mapping decided | Target slug (existing or NEW), category, document ID, pillar, service | Mapping table in metadata |
| G0.3 | No slug collision | A NEW article does not reuse an existing slug or ID | List `.mds/intelligence-hub/articles/` |
| G0.4 | Existing article read | If the slug exists, the current hub version was read in full before rewriting | Notes in the integrity record |

## G1 - Content and context integrity

Full procedure: `content-integrity-and-cross-reference.md`. Gate summary:

| # | Check | Pass criteria | How to verify |
| --- | --- | --- | --- |
| G1.1 | Context extracted | Thesis, audience, contribution, 3 main areas, claims written down | Integrity record |
| G1.2 | Claims validated | No unverified number presented as fact; no invented achievement, client, or date | Claim ledger |
| G1.3 | Internal cross-reference | Related hub articles read; terminology consistent; no contradiction with our own corpus | Notes + list of articles read |
| G1.4 | External validation | Key concepts cross-checked; zero fabricated references | Source list |
| G1.5 | House alignment | Consistent with ImpTrax positions (deterministic guardrails, earned autonomy, no vendor promo) | Integrity record |
| G1.6 | Terminology ledger | Canonical terms checked in the final text; no banned variants | Search of the final text |
| G1.7 | Mistake sweep | Numbers, names, acronyms, level numbers, table rows all verified | Checklist in the record |
| G1.8 | Conflicts escalated | Every internal or external conflict is either resolved by the author or documented as open | Open-questions list |

## G2 - Structure and formatting

| # | Check | Pass criteria | How to verify |
| --- | --- | --- | --- |
| G2.1 | Frontmatter valid | YAML parses; `id, title, category, abstract, author, readTime, verified, date, tags, pillar, service` present; `author: Munawar Abadullah` | Render the page; check no raw frontmatter leaks as text |
| G2.2 | One H1 | Exactly one H1 per page, provided by the page template; the body starts at H2 | Count H1 in rendered DOM |
| G2.3 | Heading hierarchy | H2 then H3 then H4, no skipped level, no heading used for visual size | Read the outline |
| G2.4 | Three-area structure | The three main areas each appear as an H2, in order, with the figures in their sections | Outline vs `visual-production-standard.md` |
| G2.5 | No raw artifacts | No literal `| ... |` paragraphs, no visible `<!-- -->`, no stray `**`, no unrendered frontmatter | Visual inspection of the page |
| G2.6 | Tables | Each table renders as a table; header row correct; every row has the same cell count as the header; no cell is empty by mistake | Inspect at full width and at 375 px |
| G2.7 | Table wrapping | No mid-word breaks; no column crushed to unreadable width; long cells wrap at word boundaries only; on compact widths the table uses the stacked-card fallback or a contained scroll - never page-level horizontal scroll | Inspect at 1440, 768, 375 px |
| G2.8 | Lists | Ordered and unordered lists render with correct items; no list swallowed into a paragraph | Visual inspection |
| G2.9 | Images render | Every `![...](...)` shows an image, not a link or text | Visual inspection |
| G2.10 | No page overflow | No horizontal scrollbar on the page at any tested width; overflow only inside a table wrapper | Devtools document scroll width equals viewport |

## G3 - Editorial quality

| # | Check | Pass criteria | How to verify |
| --- | --- | --- | --- |
| G3.1 | Spelling | Zero misspellings in body, headings, captions, filenames | Spell check + read |
| G3.2 | Grammar | Complete sentences; consistent tense and voice | Read aloud |
| G3.3 | No slop | No emoji, no filler intros, no "in today's fast-paced world", no repeated boilerplate | Read |
| G3.4 | No leftovers | No TODO, placeholder, lorem, author notes, or commented-out text in the body | Search `TODO`, `lorem`, `<!--` |
| G3.5 | No third-party promotion | No vendor or competitor branding in the narrative; essential standards and academic attribution kept | Read + search brand names |
| G3.6 | Honest claims | Hypotheses labeled; limitations stated; no manufactured certainty | Claim ledger |
| G3.7 | Author identity | `Munawar Abadullah` spelled one way everywhere; About the Author present, two-part profile | Read |

## G4 - Visuals

Full procedure: `visual-production-standard.md`. Gate summary:

| # | Check | Pass criteria | How to verify |
| --- | --- | --- | --- |
| G4.1 | Three creatives | Header, engine, closing - each present, each with its job | List of figure files |
| G4.2 | Placement | Figure 1 after the summary, Figure 2 in the technical middle, Figure 3 before the conclusion | Line numbers in the article |
| G4.3 | Fidelity | Each figure matches the text (names, levels, numbers, order) | Side-by-side read |
| G4.4 | No collisions | No text over a line, no text outside its container, no overlap, nothing cut off | Inspect at 100% and 50% |
| G4.5 | Legibility | Smallest canvas text >= 18 px, readable at 50% display size | Inspect at article width |
| G4.6 | Brand system | Palette and tints from the design system; color has meaning; no gradients/glow/shadows | Visual inspection |
| G4.7 | Image SEO | Descriptive lowercase filename, accurate alt text, caption `Figure n - ...` | Article source |
| G4.8 | Approval | Author approved the visuals | Approval note |

## G5 - SEO and AI discovery

| # | Check | Pass criteria | How to verify |
| --- | --- | --- | --- |
| G5.1 | Title | Hub title clear, keyword first, roughly 50-60 characters | Frontmatter |
| G5.2 | Meta description | Abstract 120-160 characters, unique, describes the value | Frontmatter |
| G5.3 | Slug | Permanent slug unchanged for existing articles; lowercase, hyphenated, keyword-bearing for new ones | Filename |
| G5.4 | Search intent | One primary search concept; the term appears in title, first paragraph, and at least two H2s naturally | Read + search |
| G5.5 | Internal links | `pillar` and `service` set and resolving to real pages | Frontmatter + click |
| G5.6 | JSON-LD on page | Article schema (headline, description, datePublished, author Person, publisher Organization) and BreadcrumbList render in the page source; Organization site-wide; FAQPage only where compliant | View source / devtools, validate with a JSON-LD checker |
| G5.7 | Structured data truth | The JSON-LD values match the visible page (title, description, date, author) | Compare |
| G5.8 | Canonical | Self-referencing absolute canonical on the route | View source |
| G5.9 | OG / Twitter | og:title, og:description, og:url and twitter mirrors present | View source |
| G5.10 | AI-engine readability | Clear definitions, direct answers, descriptive headings, FAQ, evidence-backed statements, no keyword stuffing | Read |
| G5.11 | References | References section present; every citation real and supporting its claim; no fabricated DOIs or URLs | Verify each entry |
| G5.12 | Sitemap | The slug appears in the generated sitemap (or the gap is recorded as an explicit follow-up) | Sitemap output |

## G6 - Accessibility

| # | Check | Pass criteria | How to verify |
| --- | --- | --- | --- |
| G6.1 | Contrast | Body text >= 4.5:1, large text >= 3:1 against its background | Contrast checker |
| G6.2 | Alt text | Every image has accurate alt text | Article source |
| G6.3 | Table semantics | Header cells are `th` with `scope`, data cells `td` | Rendered DOM |
| G6.4 | Keyboard | Focus visible; links reachable by tab | Keyboard walk |
| G6.5 | No color-only meaning | Anything conveyed by color is also conveyed by text or shape | Visual inspection |

## G7 - Rendering and build verification

| # | Check | Pass criteria | How to verify |
| --- | --- | --- | --- |
| G7.1 | Build | `npm run build` succeeds | Command output |
| G7.2 | No new type errors | No error in changed files (pre-existing repo errors are out of scope) | `npx tsc --noEmit -p tsconfig.app.json`, filtered to changed files |
| G7.3 | Route renders | `/intelligence-hub/<slug>` renders with zero console errors | Dev server + console |
| G7.4 | Metadata live | `document.title` and meta description match the frontmatter | Devtools |
| G7.5 | Readability test | The page passes at 1440, 768, and 375 px | Resize |

## G8 - Publication control
| # | Check | Pass criteria | How to verify |
| --- | --- | --- | --- |
| G8.1 | Author approval | Explicit written approval from Munawar Abadullah | Approval note in metadata |
| G8.2 | Hub updated | Target hub file contains the approved body | File diff |
| G8.3 | Archive | Article copy and metadata moved to `.Published` | Directory listing |
| G8.4 | Logs | Session log and Milestone-Log updated in `MDs\Content\.LOG` | Log entries |
| G8.5 | Site worklog | Entry added to `.mds/worklog/` when the change is site-structural | Worklog file |
| G8.6 | Follow-ups recorded | Sitemap, social assets, or other pending items listed | Metadata file |

## G9 - Market Pulse posts (only when `category: market-pulse`)

Full instruction: `market-pulse-editor-instructions.md`.

| # | Check | Pass criteria | How to verify |
| --- | --- | --- | --- |
| G9.1 | News sources | 3-5 verified items, each with a source and date; no hype without substance | Link map |
| G9.2 | Word count | Main article body between 1,100 and 1,300 words | Count the body, excluding frontmatter and the brief |
| G9.3 | Concept mapped | The ImpTrax model is named and the news is shown to validate, stress, or shift a specific stage or dimension | Read |
| G9.4 | Hub-and-spoke | 1-3 existing ImpTrax articles linked, each with why it matters | Count links in the body |
| G9.5 | Service traffic | At least 2 relevant service pages linked in context and listed in `services`; none unrelated to the news | Frontmatter + body |
| G9.6 | Next-version decision | `Create New Article` / `Write v2 Update` / `Hold/No Spin-Out` with rationale, title, and outline | Brief block |
| G9.7 | No thin rewrite | Every item answers "so what for execution, governance, revenue, or risk" | Read |
| G9.8 | Discovery files | `public/sitemap.xml` contains the post URL with lastmod; `scripts/_route_list.json` updated | File check |
| G9.9 | Freshness | Date is the publication date; sources are from the day of writing | Frontmatter |
| G9.10 | SEO target | Primary target recorded in the post metadata; no conflict with `.mds/conventions/seo-keywords.md` or another hub page | Target registry |
| G9.11 | Registry | Row claimed before writing, set to `published` after | `.SEO\SEO-Target-Registry.md` |
| G9.12 | Theme uniqueness | The page answers a question no sibling answers, and says so in the first 100 words | Read |
| G9.13 | Product and concept connection | One ImpTrax concept plus at least one product or service connected in context | Read |

---

## Gate Record

Copy into the article's metadata file and fill it.

```
Article: <title>   Slug: <slug>   ID: <ID>   Date: <YYYYMMDD>
G0 input/mapping      PASS/FAIL  evidence:
G1 content integrity  PASS/FAIL  evidence:
G2 structure/format   PASS/FAIL  evidence:
G3 editorial          PASS/FAIL  evidence:
G4 visuals            PASS/FAIL  evidence:
G5 SEO/AI discovery   PASS/FAIL  evidence:
G6 accessibility      PASS/FAIL  evidence:
G7 build/rendering    PASS/FAIL  evidence:
G8 publication        PASS/FAIL  evidence:
Author approval: <date and note>
Exceptions (author-written only):
```

## Reproducibility clause

Any improvement learned from one article is written back into these instruction files the same day it is learned, so the next article starts at the higher standard. The gate never drops a check; it only gains them.

---

## Scoring (every gate is scored, not just passed)

A gate is not only yes or no. Each gate G0-G8 gets a score from 0 to 10 (10 best, 0 lowest), so quality is tracked and can improve over time.

- Every failed check caps its gate score; every documented exception is noted next to the score.
- The **article score** is the average of the quality gates G0-G7 (equal weight) x 10 = a number out of 100. G8 (publication) is a switch, not points: until the author approves, the article is scored but not publishable.
- Bands: 95-100 exemplary, 85-94 good, 70-84 acceptable with fixes, below 70 not acceptable.
- Every score is recorded in `MDs\Content\.LOG\Gate-Score-Log.md` with date, article, per-gate scores, total, and what would raise it.
- Scores never replace the author's approval, and a high score never overrides a failed gate.
