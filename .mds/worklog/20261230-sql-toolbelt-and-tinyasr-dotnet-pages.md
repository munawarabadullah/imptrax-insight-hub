# 2026-12-30 — SQL Toolbelt and TinyASR .NET product clusters

## Provenance
- Staging packages: `.PLAN-Files/Inbox/V5-sql-toolbelt` and `.PLAN-Files/Inbox/V6-tinyasr-dotnet` (owner approved Gate 1).
- Sources: ImpTrax Command Control marketing workspace `120-ImpTrax-SQL-Toolbet` and `130-ImpTrax-TinyASR-DotNet`; public release README/screenshots for SQL Toolbelt; NuGet + GitHub source + pinned Hugging Face revision for TinyASR.

## Added routes (23)
- SQL Toolbelt: `/sql-toolbelt`, `/sql-toolbelt/sql-script-deployment-windows`, `/sql-toolbelt/generate-sql-scripts`, `/sql-toolbelt/dacpac-bacpac-export`, `/sql-toolbelt/faq`.
- TinyASR .NET core: `/tinyasr-dotnet`, `/tinyasr-dotnet/install`, `/tinyasr-dotnet/quickstart`, `/tinyasr-dotnet/vs-telegram-tinyasr-net`, `/tinyasr-dotnet/faq`.
- TinyASR .NET languages (13): `/tinyasr-dotnet/languages` + 12 guides: english, british-english, french, italian, russian, arabic, spanish, german, portuguese, chinese, hindi, urdu-and-regional-languages.

## Verification of product facts
- SQL Toolbelt release v0.1.3.0 (GitHub API 2026-12-30), Windows x64 installer 61,429,080 bytes, 10 screenshots.
- TinyASR packages 0.1.0 (NuGet API), Apache-2.0, project github.com/ImpTrax/TinyAsrDotNet. Shipped core nupkg net8.0/net10.0 DLLs embed 38/38 pack names and 94/94 codes; runtime nupkg has native libs for win/linux/osx x64+arm64; Hugging Face pinned revision has 38/38 packs with matching sizes.
- Public pages contain no internal category-number wording. All 23 pages include the inclusive New York-based American company section and mention French, Italian, Russian and all other supported languages.

## Files
- `src/pages/sql-toolbelt/*` (9 files), `public/sql-toolbelt/assets/*` (11 files).
- `src/pages/tinyasr-dotnet/*` (22 files), `public/tinyasr-dotnet/assets/og-tinyasr-dotnet.png`.
- Modified: `src/App.tsx`, `src/components/RouteSEO.tsx`, `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/pages/Index.tsx` (home Products section), `public/sitemap.xml` (98 URLs), `LLMs.txt`, `AGENTS.md`.
