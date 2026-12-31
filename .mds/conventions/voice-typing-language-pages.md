# Voice Typing Language Pages — Convention & How-To

Reusable rules for the 73 Voice Typing language pages under `/voice-typing/languages/...` and for any future page/asset update on imptrax.com. The agent-facing copy of this playbook is the skill `C:\Users\Munawar\.agents\skills\update-imptrax-website\SKILL.md` with working scripts in its `scripts\language-pages\` folder. That master skill also covers the full playbooks for **journal articles → Intelligence Hub** (`.mds/intelligence-hub/articles/<slug>.md` frontmatter + category/pillar/service contract), **product clusters** (adding a child page to an existing product; creating a new product; content fragment + data entry + route + RouteSEO + sitemap + nav), **service pages**, and the **design-system theme rules**.

## URL slug rule (final, owner-approved)

```
/voice-typing/languages/<english-language-name>-voice-typing-free-windows-app-local-ai
```

- One page per language from `src/pages/voice-typing/packs.json` (38 packs → 73 languages; `yue` = Cantonese pack, `zh` = Chinese pack).
- Lowercase ASCII English full name; never codes (`ur`, `ja`), never combo pack names (`hindi-marathi-urdu`), never bare language names.
- Implemented in `VoiceTypingPackPage.tsx` as `SLUG_SUFFIX` + `makeLangSlug(name)`.
- 102 old slugs stay alive through `legacySlugs.json` (permanent redirect). Every rename updates `sitemap.xml`, `RouteSEO.tsx`, `scripts\_route_list.json` and internal links in the same change.

## Page files

- Custom page fragments: `src/pages/voice-typing/content/languages/<code>.html` — loaded by `import.meta.glob("./content/languages/*.html", { query: "?raw" })` in `VoiceTypingPackPage.tsx`; the slim `buildLanguageHtml` fallback is only used when a file is missing.
- Bottom language nav (73 links) is appended automatically by `languageNavHtml(code, ui.allPacks)`.
- Main English page: `src/pages/voice-typing/content/voice-typing.html`. Hub: `/voice-typing/languages`.

## Page content rules

- Every language has its own page **written in its own language**, all sections localized (hero, story, how it works, uses, examples, tips, free/local, wider-view reference, 6 FAQs, disclaimer, byline). No copy-paste translation; each page needs its own culturally specific typing difficulty angle (e.g. Japanese IME/kanji, Russian layout switch, Hindi matras, Arabic letter shapes, German umlauts, Thai script without spaces) and ≥60% unique content vs other language pages.
- One credible public/institutional AI reference per country (e.g. IndiaAI Mission 2024 / NITI Aayog 2018; Japan AI Promotion Act 2025 / Society 5.0; UAE AI Strategy 2031; China New Generation AI Development Plan 2017; South Korea AI Framework Act 2025; Pakistan National AI Policy 2025 + NCAI at NUST). Never a private company. Include the non-affiliation sentence: the app is not part of any government programme and has no connection to any government body.
- RTL languages (`ur`, `ar`, `he`, `fa`) get `dir="rtl"`; captions/alt never contain meta words like "(interface recreation)".

## Reserved words — NEVER translate

Keep the exact word in Latin script (or owner-approved local-script transliteration, e.g. Urdu `کلاؤڈ` for cloud). Never use an ordinary native word (e.g. `بادل` for cloud is wrong).

Protected list: `ImpTrax Voice Typing`, `ImpTrax`, `Windows`, `x64`, `AI`, `cloud`, `Playground`, `General`, `Change model`, `Dictation language`, `Ctrl+Pause`, `Ctrl`, `Pause`, `Esc`, `Outlook`, `Gmail`, `Teams`, `Word`, `Notepad`, product names `ImpTrax TinyASR .NET`, `ImpTrax SQL Toolbelt`, `Urdu Dictator`.

Generation mechanics:
- Protect terms with unique tokens before translating and restore after; when translating with the Google unofficial endpoint, translate **field-by-field** for Cyrillic/agglutinative languages (bracket tokens like `[[0]]` survive where `QZRESnZQ` gets transliterated to Cyrillic such as `ҠЗРЭС13ЗҠ`; the batch `|||` delimiter can be reordered/split and shift fields).
- Verify every generated page: no `QZ`/`[[`/Cyrillic-transliterated tokens (`[А-Я]{2,}\d+[А-Я]{2,}`), no `{pack}`/`{langs}`/`{name}` placeholders, reserved terms present verbatim (Playground ≥2, Windows ≥2, Ctrl+Pause ≥2, cloud ≥1), button `(x64)` not `(к64)`, h1 not "Windows"-only and not English on localized pages.

## One-click download navigation (owner-approved 2026-12-31)

- Every language page has a `#download-pack` section directly after the hero: localized kicker + title "Download the <Language> language pack", badge `Language pack: <English pack names>` · `Includes: <native names>` · `<sizeMiB> MiB` when known, the localized primary Download button (same GitHub release page as hero), 5 numbered steps (Install ImpTrax Voice Typing → General / Change model → download the named pack once → Dictation language → Ctrl+Pause), the pack-chooser image (`-02.webp`, moved here from "How it works"), and the other-languages note (omitted for single-language packs).
- Hero secondary (ghost) button is an in-page anchor `href="#download-pack"` with a localized CTA label (e.g. "Scarica il pacchetto Italiano ↓") — never links to the English hub.
- All user-facing download CTAs (main page, hub, how-to, compare, every language hero + download block) link to the GitHub release page `https://github.com/ImpTrax/VoiceTyping-Releases/releases/latest` where `ImpTraxVoiceTyping-x64.exe` is listed; the direct `/download/ImpTraxVoiceTyping-x64.exe` URL is only for JSON-LD `downloadUrl`.
- Bottom language grid heading + lede come from `packNavI18n.json` (localized "Voice typing in your language" + lede naming the current language) — never `ui.allPacks`. Its 73 chips link to `/voice-typing/languages/<slug>#download-pack`: one click lands the visitor directly on the target language's download block (same-language chip jumps to the block too).
- Hub `/voice-typing/languages` cards link to `<slug>#download-pack`; the hub has no duplicate bottom chip grid. Main page bottom grid chips also use `#download-pack`.
- `VoiceTypingShell.tsx` scrolls to the hash element in a `useLayoutEffect` with instant scrolling (temporarily disables global smooth scroll), updates version text before scrolling, and re-aligns if GitHub release data arrives later; `.vt-pack-download{scroll-margin-top:112px}` offsets the sticky header. Hash-only links (`#download-pack`) are routed through React Router too.
- `packNavI18n.json` generation: per-field Google translation, protect reserved words + pack names + native names with `⟦n⟧` tokens numbered in order of appearance (bracket `[[n]]` breaks in several scripts; batch `|||` reorders fields); clean zero-width chars and Odia `|` separators; alternate English phrasings for stubborn token cases (am/or/tk/tt). Scripts: `gen_pack_nav_i18n2.py`, `fix_fail4.py`/`fix_fail_am_or.py`/`fix_or_only.py`, `apply_lang_nav_fix.py`, `add_block_button.py`, `validate_all_73.py`, `verify_clickthrough.py`, `sweep_all73.py` (in the skill's `scripts\language-pages\`).
- Site-wide: universal `Footer.tsx` has an **ImpTrax Products** band (4 product cards + Languages links) on every page incl. home, Company column has no product entries, copyright year dynamic; home products grid has 4 cards incl. ImpTrax Voice Typing; Header `isProductActive` includes `/voice-typing`; search index has Voice Typing Languages.

## Images (2 per language, keyword-intense English filenames)

- Playground: a shortest dictation example from that language's page shown in the transcript + English UI chrome.
- Pack chooser: the language's own pack highlighted with "In use", 6 other packs listed.
- Rendered from HTML @1280×800 via headless Edge → WebP (Pillow q86), saved in `public/voice-typing/assets/languages/`:
  - `<english-language-name>-voice-typing-playground-free-windows-app-ImpTrax-NY-01.webp`
  - `<english-language-name>-voice-typing-language-pack-free-windows-ImpTrax-NY-02.webp`

## Claims & branding

- Free, no fee, no freemium, no upsell. Voice stays on the PC; offline dictation is "designed to work after the pack is downloaded" with footnote: installing, downloading packs and checking for updates need internet.
- Never call the speech model an LLM — "local AI" / "local speech model".
- Repo `AGENTS.md` brand rules apply on every page: ImpTrax capitalization, US English, multilingual-inclusive wording (French, Italian, Russian, English American/British + all other supported languages including regional ones; Urdu only one of 38 packs), ImpTrax emblem in hero, pale-blue third-party attribution disclaimer.

## Sitemap, verification, publish

- `public/sitemap.xml`: 77 Voice Typing URLs (4 core + 73 language pages), lastmod = publish date, no trailing slash, no duplicates. Refresh with the `update_sitemap_final.py` pattern; verify every language URL equals the computed slug (`verify_sitemap_slugs.py`).
- Gates before commit: `check_all_custom.py`, `check_tokens.py`, `check_reserved.py`, headless Edge DOM check on `http://localhost:4173` (`verify_all_lang_pages.py`), `npx tsc --noEmit -p tsconfig.app.json`, `npm run build`.
- Commit + push `main`; mirror changed files into `.PLAN-Files/Inbox/V7-voice-typing/staging/` (not committed); log in `.mds/worklog/`.

See also: `.mds/worklog/20261231-voice-typing-languages.md` for the full rollout record.
