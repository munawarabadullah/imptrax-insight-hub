# Worklog — Voice Typing language navigation fix + universal footer Products band

**Date:** 2026-12-31
**Area:** `src/pages/voice-typing/`, `src/components/{Footer,Header}.tsx`, `src/pages/Index.tsx`
**Convention doc:** `.mds/conventions/voice-typing-language-pages.md`
**Skill:** `C:\Users\Munawar\.agents\skills\update-imptrax-website\` (scripts in `scripts\language-pages\`)

## What was wrong (verified live on www.imptrax.com)

- Bottom language grid chips already linked correctly to each language's own latest-URL page (clicked "Shqip" on the Romanian page → Albanian page). No old slugs in content.
- Grid heading reused `ui.allPacks` = "All 38 language packs" — same label as the top hero ghost button, but the grid lists 73 language pages and the top button went to the English hub `/voice-typing/languages` (back-and-forth bounce).
- No language-specific download block on the language page: only the generic installer button; pack name ("Romanian, Albanian") was buried in "How it works" step 1.
- Footer buried the 4 products inside the "Company" column (12 mixed links); no Products section; copyright said 2024.
- Home "ImpTrax Products" grid listed only 3 of 4 products (Voice Typing missing).
- Header `isProductActive` did not include `/voice-typing`, so Products nav wasn't active on Voice Typing pages.

## What changed (approved design: Footer Option A + full hyperlink fix)

### Language pages (all 73)
- New `packNavI18n.json` — localized strings for 73 languages: hero ghost CTA, pack block (kicker/title/label/includes + 5 steps + other-languages note), bottom-nav heading + lede. Reserved words kept verbatim (`ImpTrax Voice Typing`, `Windows`, `x64`, `General`, `Change model`, `Download`, `Dictation language`, `Ctrl+Pause`); pack names + native names protected with `⟦n⟧` tokens (Google Translate mangles `[[n]]` in several scripts; per-field translation, appearance-order token numbering; Odia `|` separators cleaned; alternate phrasings for am/or/tk/tt).
- New section `#download-pack` right after hero on every language page: kicker, h2 "Download the <Language> language pack", badge "Language pack: <English pack name> · Includes: <native list> [· size MiB]", the localized primary Download button (cloned from the hero CTA), numbered 5 steps (install → General/Change model → download the named pack once → Dictation language → Ctrl+Pause), the pack-chooser image (moved here from "How it works"), other-languages note. `dir` matches page (RTL padding rules added).
- Hero ghost button is now an in-page anchor `href="#download-pack"` with a localized label (e.g. "Scarica il pacchetto Italiano ↓") — no more jump to the English hub.
- Bottom language grid: heading + lede from `packNavI18n.json` (e.g. "Digitazione vocale nella tua lingua" / "Ogni lingua supportata ha la propria pagina…"), 73 chips each linking to `/voice-typing/languages/<slug>#download-pack` (one click → target page lands directly on its download block; same-language chip jumps to the block too).
- Hub `/voice-typing/languages`: cards now link to `<slug>#download-pack`; removed the duplicate bottom 73-chip grid (cards already are the grid).
- Main page `/voice-typing` bottom grid chips also link to `#download-pack`.
- `VoiceTypingShell.tsx`: hash-aware scroll (uses `pathname, hash, key`) → `document.getElementById(id).scrollIntoView({block:"start"})`; `scroll-margin-top: 112px` on the block clears the sticky header.
- CSS: `.vt-pack-badge`, `.vt-pack-steps` (decimal list markers visible; `display:list-item`), `.vt-pack-download`, RTL paddings.

### Site-wide
- `Footer.tsx` (universal, all pages incl. home): new **ImpTrax Products** band at the top of the footer — 4 cards (Urdu Dictator, ImpTrax Voice Typing + Languages (73), SQL Toolbelt, TinyASR .NET + Languages (38)) with one-line descriptions and links; "Company" column trimmed to Company/Resources links; copyright year dynamic (shows 2026).
- `Index.tsx`: home "ImpTrax Products" grid now 4 cards including ImpTrax Voice Typing (grid `lg:grid-cols-4`).
- `Header.tsx`: `isProductActive` includes `/voice-typing`; search index adds "Voice Typing Languages" → `/voice-typing/languages`.

## Verification (all green)

- `validate_all_73.py`: 73 pages, 0 problems (sections=10, one #download-pack, one anchor button, 5 steps, primary button count 2, one -02.webp inside block, no `⟦`/`[[`/`{{`/QZ tokens, JSON complete).
- `sweep_all73.py` (CDP browser sweep of all 73 pages): checked 73/73, 0 fails (h1, block, 5 steps, cta, image, ghost href, 73 chips, localized nav heading, no tokens, no horizontal overflow).
- `verify_clickthrough.py` (CDP): FAILS = [] — hero ghost click lands block at top 112px; chip → French page at block; back chip → Italian at block; same-language chip re-scrolls; hub card → German at block; main grid chip → Spanish at block; header Products active on VT pages, not on home; footer band on VT page + home + service page; Company clean; © 2026; home 4 product cards; Arabic RTL dir/padding/list-style; mobile 390 no overflow (ar + it); steps list-style decimal + li list-item.
- `npx tsc --noEmit -p tsconfig.app.json` exit 0; `npm run build` success.
- Screenshots reviewed: Italian top (numbered steps + block button + pack image), Arabic RTL top, mobile 390 viewport.
- Sitemap unchanged (no URL changes; 77 Voice Typing URLs still valid).

## Publish trail

- Commit `fffc45e` on `main` (2026-12-31) — one-click download navigation, `#download-pack` block, `packNavI18n.json`, universal footer Products band, home 4-card products grid, Header active fix, docs.
- Staging mirror synced to `.PLAN-Files\Inbox\V7-voice-typing\staging\`.
- Prior commits: `eef59dd` (73 custom pages + images), `dfadf12` (doc hash/skill cross-ref).

## Footer product cards - whole card clickable (2026-12-31)

- Replaced the duplicate `Open →` anchor with a visual label; the product name anchor now uses a stretched `after:absolute after:inset-0` overlay so the entire footer product card is clickable to the product page (`/urdu-dictator`, `/voice-typing`, `/sql-toolbelt`, `/tinyasr-dotnet`).
- Added `group relative` + hover border/background and visible focus ring on the stretched link; secondary Languages links use `relative z-10` so they stay independently clickable (`/voice-typing/languages`, `/tinyasr-dotnet/languages`).
- Live CDP real-mouse test on local preview: clicking card meta text, card empty background, and `Open →` label each go to the product page; clicking Languages links goes to the language page; all passed.
