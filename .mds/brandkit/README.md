# ImpTrax Brand Kit

Source of truth for the ImpTrax visual identity. The public page is `/brandkit`. The data the page renders lives in `src/lib/brandKit.ts`; this document records the decisions and rules for people.

## Logo and wordmark

- The emblem is always paired with the wordmark.
- The wordmark is text, not an image: `Imp` in Imp Blue `#044A6E`, `Trax` in Trax Green `#07944A`, no space, capital I and capital T.
- In the footer, the lockup sits on a white plate because the footer surface is Action Blue.
- Clear space around the lockup equals the emblem width.
- Never stretch, recolor, outline, or gradient the wordmark. Never place Imp Blue on Action Blue.
- Minimum width: 120 px digital, 30 mm print.

## Colors

| Name | Role | HEX | RGB | HSL |
| --- | --- | --- | --- | --- |
| Imp Blue | Wordmark, Primary 1 | #044A6E | 4, 74, 110 | 199, 93%, 22% |
| Trax Green | Wordmark, Primary 2 | #07944A | 7, 148, 74 | 148, 91%, 30% |
| Action Blue | Primary action | #004CA8 | 0, 76, 168 | 213, 100%, 33% |
| Accent Green | Accent action | #12873D | 18, 135, 61 | 142, 76%, 30% |
| Soft Blue | Secondary surface | #EAEFF6 | 234, 239, 246 | 213, 40%, 94% |
| Mist | Muted surface | #F3F3F7 | 243, 243, 247 | 240, 20%, 96% |
| Ink | Foreground | #18181B | 24, 24, 27 | 240, 6%, 10% |
| Slate Text | Muted foreground | #5C5C66 | 92, 92, 102 | 240, 5%, 38% |
| Hairline | Border | #E4E4E7 | 228, 228, 231 | 240, 6%, 90% |
| White | Background | #FFFFFF | 255, 255, 255 | 0, 0%, 100% |

The logo shades were sampled from the actual lockup files, not guessed. The action and accent tokens are the CSS variables the site renders.

## Design tokens

Components reference tokens, never raw hex:

- `--primary` 213 100% 33% (#004CA8)
- `--accent` 142 76% 30% (#12873D)
- `--secondary` 213 40% 94% (#EAEFF6)
- `--muted` 240 20% 96% (#F3F3F7)
- `--muted-foreground` 240 5% 38% (#5C5C66)
- `--foreground` 240 6% 10% (#18181B)
- `--border` 240 6% 90% (#E4E4E7)
- `--ring` 213 100% 33% (#004CA8)

## Typography

- Interface: native system sans stack (`ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial`).
- Logotype: Orbitron 800, self-hosted from `public/fonts/orbitron-800.woff2` (SIL Open Font License). Utility class `.font-logo`.
- The original ImpTrax wordmark is a custom logotype. Orbitron is the closest available match and the approved stand-in for live text. Use it only for the wordmark (footer and brand kit), never for body copy.
- Scale: display 48 to 60, H1 36 to 40, H2 30 to 32, H3 22 to 24, body 16 to 18, small 14.

## Usage

- One primary action per view. Secondary actions use outline.
- Radius is 8 px across buttons, inputs, and cards.
- Focus uses the Action Blue ring. Never remove the focus indicator.
- Body text on white uses Ink. Slate Text is for secondary copy at 16 px and above.
- Green is an accent for icons and metrics, not small body text.
- Wordmark colors require a light surface.

## Pages

- `/brandkit` renders this system with downloadable assets and copy-to-clipboard values.
- Footer links to it under Brand Kit.
