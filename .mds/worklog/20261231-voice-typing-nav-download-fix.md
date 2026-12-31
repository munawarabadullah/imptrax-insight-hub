# Worklog - Voice Typing language navigation + GitHub download page fix

**Date:** 2026-12-31
**Area:** `src/pages/voice-typing/*`, `src/pages/voice-typing/content/**/*.html`, `LLMs.txt`, `.mds/conventions/voice-typing-language-pages.md`
**Skill:** `C:\Users\Munawar\.agents\skills\update-imptrax-website\`

## Root causes found

- `VoiceTypingShell.tsx` scrolled to `#download-pack` inside a `useEffect` with `setTimeout(0)`, while global `html { scroll-behavior: smooth }` animated the scroll. Clicking a language chip from the bottom of a language page could take >1.5s to arrive, and the shared click-through test intermittently failed on the main-page chip.
- The installer version text is written after render by an effect when GitHub release data arrives. On some scripts (e.g. Tamil) that extra text wraps the hero meta line, pushing `#download-pack` down 22px after it had already been scrolled to.
- All 148 download links in the language/main content HTML plus the shared TSX constants pointed to the raw `/releases/latest/download/ImpTraxVoiceTyping-x64.exe` asset instead of the GitHub release page that lists the EXE asset for installation.

## What changed

- `installerRelease.ts`: split `INSTALLER_PAGE_URL` (user-facing GitHub release page) and `INSTALLER_DOWNLOAD_URL` (direct asset, kept for JSON-LD `downloadUrl`).
- All user-facing download buttons (main page, hub, how-to, compare, all 73 language heroes + `#download-pack` blocks, fallback builder) now link to `https://github.com/ImpTrax/VoiceTyping-Releases/releases/latest`.
- Replaced 148 raw asset hrefs across `src/pages/voice-typing/content/**/*.html` with the release page URL.
- `VoiceTypingShell.tsx`:
  - Populates version/size/hash text in a `useLayoutEffect` before scrolling.
  - Scrolls in `useLayoutEffect` with instant scrolling (temporarily disables CSS smooth scroll) so language chips land immediately on `#download-pack` at 112px.
  - Re-aligns `#download-pack` if GitHub release data arrives after first paint; no longer resets scroll when release data arrives on pages without a hash.
  - Intercepts in-page `#hash` links (`#download-pack`) through React Router as well as root-relative links.
- `VoiceTypingPackPage.tsx`: fallback "other languages" chips also target `#download-pack`.
- Updated `LLMs.txt`, `.mds/conventions/voice-typing-language-pages.md`, and the update-imptrax-website skill generator/verifier expectations.

## Verification

- `npx tsc --noEmit -p tsconfig.app.json` → exit 0.
- `npm run build` → success.
- Custom CDP test (`test_vt_fix.py`):
  - all 73 language chips clicked from a language page → each route + `#download-pack` landed at top 112px, CTA = release page, 0 failures;
  - Telugu page bottom → English chip landed instantly on block;
  - hero ghost `#download-pack` → block at 112px;
  - main page chip → Spanish block at 112px;
  - main, how-to, compare, hub download CTAs all = GitHub release page;
  - direct `/voice-typing/languages/telugu-...-local-ai#download-pack` → block at 112px with release-page CTA.
- GitHub release API: latest tag `v0.1.2.0`, asset `ImpTraxVoiceTyping-x64.exe`.

## Exhaustive 73-page audit (all pages confirmed)

- Static source audit: **73/73** language fragments have one `#download-pack`, hero ghost `#download-pack`, no raw `.exe` URL, both download CTAs on the GitHub release page, all local images exist.
- Live browser audit (Edge CDP, mocked release API for deterministic cold loads):
  - **73/73** SPA bottom→language-chip clicks landed on the target page's download block at top `112px`.
  - **73/73** hero ghost `#download-pack` buttons landed at `112px` after scrolling to top.
  - **73/73** cold direct loads of `/voice-typing/languages/<slug>#download-pack` settled at `112px` with `v0.1.2.0`.
  - **73/73** pages have 73 chips all pointing to valid language pages with `#download-pack`; only the current language chip has `aria-current="page"`.
  - **4/4** other Voice Typing pages (main, hub, how-to, compare) have all download CTAs on the GitHub release page; hub has 73 cards, main has 73 chips.
  - All VoiceTyping-Releases links in pages use the release page; zero raw `/download/ImpTraxVoiceTyping-x64.exe` links.
- GitHub release page `.../releases/latest` resolves to tag `v0.1.2.0`; its expanded assets fragment lists `ImpTraxVoiceTyping-x64.exe` (HTTP 200).
- Release-data re-align guard added: late GitHub API data only re-scrolls when `#download-pack` is still near the top (`112 < top <= 320`), never yanking a visitor who already scrolled away.
- Report: `C:\Users\Munawar\AppData\Local\Temp\opencode\vt_all_pages_audit.json`.
