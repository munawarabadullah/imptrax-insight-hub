# Visual Production Standard

**Enhancement 2** - companion to `master-ai-agent-instructions-v1.md` (V1.0, section 7). Created 2026-12-14.
**Author / content owner:** Munawar Abadullah

How the three creatives of an article are conceived, drawn, placed, and verified. Written so the same quality is reproducible for every article.

## 1. The visual narrative: three creatives, three jobs

Every long-form article gets exactly three principal visuals, in this order:

| # | Name | Job | Placement |
| --- | --- | --- | --- |
| 1 | Header creative | Distill the whole concept: the framework at a glance, with its levels, actors, and direction of travel. | Near the top, after the Executive Summary. |
| 2 | Engine creative | Show the mechanism: the architecture, the handshake, the brain - how the system actually works. | At the architectural middle, inside the technical section. |
| 3 | Closing creative | Drive the point home and connect the related particles: the constraint, the summary, the link to the sibling concepts. | Just before the Conclusion. |

The header answers "what is this?", the engine answers "how does it work?", the closing answers "so what?".

More visuals are allowed only when the article develops more than three distinct complex concepts, and each extra visual must repeat the same three-job logic (context, mechanism, takeaway).

## 2. Text-visual relationship

- The text must be able to stand alone; a figure is an explanation, never the only carrier of meaning.
- The figure must match the text exactly: same levels, same numbers, same names, same order. A figure that says something the text does not is a defect.
- Captions: `Figure n - <what it shows>.<what to notice>.` Alt text describes the actual image for a screen-reader user; no keywords stuffed in.
- Filenames are SEO descriptive, lowercase, hyphenated: `imptrax-<topic>-<what-it-shows>.svg`.

## 3. Article structure around the visuals

The article is built from the whole concept outward:

1. **Whole** - the framework named and summarized (Executive Summary).
2. **Three main areas** - the concept decomposed into exactly three parts, each with its own H2 (for the maturity matrix: the modes, the engine, the assessment).
3. **Header creative** - the whole, rendered.
4. **Middle / brain** - the engine area: architecture, contracts, state, verification.
5. **Drive it home** - analysis, limitations, the constraint.
6. **Closing creative** - the takeaway, connecting related concepts.
7. **Conclusion**, FAQ, references, About the Author.

If a section does not fit one of the three areas, it belongs to front matter (summary), back matter (FAQ, references), or it is cut.

## 4. Design system for creatives

- Canvas 1600 wide (900-1000 tall), 16:10-16:9, white background.
- Palette: Ink `#18181B`, Slate `#5C5C66`, Hairline `#E4E4E7`, Action Blue `#004CA8`, Accent Green `#12873D`.
- Tints as "watercolor" fills: lightest blue `#F5F8FC` / `#EFF5FB`, lightest green `#F0F8F3` / `#EAF5EE`, Mist `#F3F3F7`.
- Color carries meaning: blue = human-owned control, green = machine-verified control, solid blue = the deterministic destination. Never use color decoratively.
- Type: one sans stack. Scale - eyebrow 22, titles 28-44, big headline 60-64, body labels 20-21, captions 18-20. Hierarchy by size and weight, not by many colors.
- Spacing: align to a 20 px grid. Equal margins (100 px), equal gutters between panels.
- Glyph language: ring = control loop; dot = human. Reuse the same glyph across figures so the reader learns it once.
- Connectors: orthogonal routes (elbows) preferred over diagonals; dotted for "logical / conditional" flow, solid for "actual" flow, arrowheads only at the end.
- No gradients (except the site hero), no glow, no drop shadows, no background grids, no decorative orbs, no stock imagery, no emoji.

## 5. Hard rules (each one has failed before)

1. **No text over a line.** A label either sits in clear space or the line is broken around it. Minimum 10 px between any text and any stroke.
2. **No overlap between text and borders.** Every label fits inside its container: estimate width as characters x 0.55 x font-size and keep at least 24 px padding on each side.
3. **No mid-word breaking** in tables or figures. Wrap at spaces only.
4. **Legibility at 50%.** The figure is displayed at roughly half its canvas width in the article; the smallest text must still read at that size (18 px canvas text is the floor).
5. **Nothing cut off.** All content sits inside the canvas with a 60 px safe margin; the longest caption line is measured, not hoped.
6. **Consistent numbering** across figure, table, and text (0 manual, 1 co-pilot, 2 signoff, 3 autopilot, 4 orchestrate).
7. **One focal point per figure.** If everything is emphasized, nothing is.

## 6. Production workflow

1. Write the figure brief: job, key message, elements, numbers.
2. Sketch the layout in text (boxes, rows, coordinates) and check the math of every position before drawing.
3. Draw the SVG.
4. Self-review at 100% and at 50%: overlaps, cut-offs, longest labels, alignment, contrast.
5. Fix, then re-review.
6. Place in the article at the marked position with caption and alt text.
7. Author approval before publication.

## 7. Verification checklist

- [ ] Three creatives exist: header, engine, closing - each with its job.
- [ ] Each figure matches the text (names, levels, order, numbers).
- [ ] No text crosses a line or a border; every label fits its container.
- [ ] Longest label measured; nothing cut off; 60 px safe margin respected.
- [ ] Legible at 50% scale.
- [ ] Palette and tints only from the design system; color has meaning.
- [ ] Orthogonal connectors, consistent glyph language, one focal point.
- [ ] SEO filename, alt text, and caption present for each image.
- [ ] Author approval received.
