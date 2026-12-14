# Design System

The visual rules for imptrax.com after the 2026-12 design pass. Apple-inspired restraint, ImpTrax brand colors.

## Design read

Enterprise B2B services site for C-suite and technical buyers. Dial ENERGY 2 / RHYTHM 2 / MOTION 1. Calm, confident, minimal.

## Color

- Use the brand kit values in `src/lib/brandKit.ts` and the CSS tokens in `src/index.css`.
- Palette: Action Blue `#004CA8`, Accent Green `#12873D`, Soft Blue `#EAEFF6`, Mist `#F3F3F7`, Ink `#18181B`, Slate Text `#5C5C66`, Hairline `#E4E4E7`, White.
- One accent per view. Green is for checks, metrics, and small accents, not headings.
- No purple, cyan, pink, teal, orange, or amber as brand colors.

## Gradients

- The Hero background gradient is the only gradient allowed.
- Page hero sections may keep the hero gradient. Every other gradient is removed and replaced with a solid token.
- No gradient text, ever. No `bg-clip-text`.
- No decorative blurred orbs, particles, floating icons, background grids, or shimmer overlays.

## Typography

- Interface font: native system sans stack.
- Logotype: Orbitron 800, wordmark only.
- H1: capped at `clamp(2.25rem, 4.2vw, 3.5rem)`, one color, keyword first.
- H2: capped at `clamp(1.75rem, 3vw, 2.5rem)`.
- Headings use tight tracking (`-0.02em`) and balanced wrapping. Body copy uses pretty wrapping.
- A two-part H1 puts the keyword in the H1 and the tagline in a muted subhead, never a second colored sentence inside the H1.

## Surfaces and depth

- White cards on light surfaces, hairline borders, small radius (8 px).
- Solid blue sections for calls to action. No gradient CTA.
- Shadows are subtle and used only for elevation. Avoid the floating-page look.

## Motion

- Motion only where it explains or confirms. No looping decoration.
- Buttons scale to 0.98 on press with a 160 ms ease-out curve.
- `prefers-reduced-motion` disables movement.
- Focus is always visible with the Action Blue ring.

## Layout

- Generous whitespace, one focal point per screen.
- Section rhythm varies between text-led, card grid, and solid band. Avoid uniform repetition.

## Enforcement

- Run `rg "bg-gradient" src/pages src/components -g "!ui/**" -g "!Hero.tsx"` and allow only the page hero gradient in `RealEstateSoftware.tsx`.
- Run `rg "bg-clip-text|text-transparent" src` and expect zero.
- Run `rg "animate-float|animate-blob|animate-bounce|animate-shimmer" src` and expect zero outside the hero.
