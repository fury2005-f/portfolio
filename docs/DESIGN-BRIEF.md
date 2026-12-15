# Design brief: Bharath S portfolio

Sources: Hallmark `redesign` (full depth, theme dealt: **Lumen**, night), frontend-design principles, sloplint baseline (`.hallmark/before.txt`: 14 FAIL, 3 REFLEX, 18 WARN), ui-review checklist.
Note: the live page could NOT be rendered for this review (browser extension offline). Findings below come from source and linter, not from screenshots. Verify visually after each merge.

## Hard rules for every task
1. **Content is the user's real résumé.** Do not edit `src/constants/index.js`. Invent no project, metric, testimonial, logo, date or claim. Do not reword copy except where a rule below names it.
2. **Keep wiring**: every link, form field, handler, id, `key`, `name`, route, and the EmailJS flow in Contact. Edit markup inside the component that owns it.
3. **Stay inside your `scope` paths.** Do not run git commands, do not commit (the orchestrator commits). Do not add dependencies.
4. Colours and fonts only via tokens (below). No hex, `white`, or `black` literals outside the token block.
5. Motion: `transform` and `opacity` only. Never `transition: all`. Never animate width/height/top/left. Every animation has a `prefers-reduced-motion: reduce` fallback. Content must be visible without JS animation completing.
6. Every interactive element gets a visible `:focus-visible` ring (brass, 2px, offset 2px, instant) and a pressed (`:active`) state.
7. `overflow-x: clip` on `html` and `body`, never `hidden`, never `100vw`.
8. Heights in `dvh`/`svh`, not `vh` or `min-h-screen`.
9. Labels, captions, tags, nav links: body face, one step smaller, lowercase or sentence case, **no uppercase, no letter-spacing**. No middle-dot-joined strings, no arrows glued to link text, no emoji icons, no decorative status dots.
10. Never a card inside a card. Never purple-to-blue gradients. No blurred glowing orbs.
11. Icon-only buttons, `<svg>`, `<canvas>` get `aria-label` or `aria-hidden="true"`.
12. Typographic quotes in prose (use ’ and “ ”). No em/en dashes in copy (use comma, colon, full stop).

## Tokens (Task T1 owns these; all others consume them)
Declare in `@theme` in `src/index.css` and mirror as CSS variables on `:root`.

```
--color-paper:   oklch(12.5% 0.027 290)   page ground (violet-black)
--color-paper-2: oklch(16% 0.03 290)      bands, wells
--color-paper-3: oklch(20% 0.032 290)     raised surface
--color-ink:     oklch(96% 0.01 300)      body and headings
--color-ink-2:   oklch(85% 0.017 298)
--color-muted:   oklch(69% 0.026 295)     labels, captions (check 4.5:1 on paper)
--color-rule:    oklch(27% 0.034 290)     hairlines
--color-rule-2:  oklch(36% 0.04 292)      control edges
--color-accent:  oklch(80% 0.15 62)       molten brass: primary fill, focus ring, one line per screen. Under 5% of any screen.
--color-accent-ink: oklch(14% 0.028 290)  text on brass
--color-accent-2: oklch(72% 0.15 12)      rose: the one verb in the hero headline only
--color-live:    oklch(80% 0.13 155)      "available for work" state only
--radius-card: 10px   --radius-pill: 999px   --rule-hair: 1px
--shadow-card: 0 28px 64px -30px oklch(4% 0.02 290 / 0.8)
```
Remove the old palette names (`aqua, mint, royal, lavender, fuchsia, sun, sand, coral…`) only after no file references them; T1 keeps them as aliases to the new tokens so other tasks do not break the build mid-redesign. T1 also replaces the body `#03070b` and `color: white`.

## Type
- Fonts: **Instrument Serif** (display), **Geist** (body 400/500), **Geist Mono** (readouts and code only, 13px). Replace the Funnel Display import with one Google Fonts `<link>` in `index.html` (preconnect, `display=swap`).
- Display: Instrument Serif 400, **lowercase**, tracking -0.015em, line-height 0.95 to 1.02. Sets a step large: hero `clamp(3.5rem, 9vw, 8rem)`; section heads `clamp(2.5rem, 5vw, 4.5rem)`. Heads are one weight, one colour.
- Body 16px minimum, line-height 1.6, measure under 70ch. Figures use `tabular-nums`.
- Labels: Geist 400, 14px, `--color-muted`, lowercase, untracked.
- Hero headline has exactly one accented word, a verb, in `--color-accent-2` with a 1px underline that draws in once (`transform: scaleX`). Waive nothing else.

## Layout
- One container: `max-w-7xl`, centred, same gutters everywhere (`.c-space`). One vertical rhythm between sections (`py-24 md:py-32`).
- Hero at 1280x800: headline, one sentence, primary action all visible without scrolling. The 3D bird may stay as the signature but must not cover text and must be lazy-loaded.
- Surfaces: hairline 1px wells on `paper-2`, 10px radius, pills for controls. Depth by lightness step, not glow. At most two bands per page. One blueprint-grid texture (1px lines, 48px pitch) inside one well only, never under running text.
- One primary button (solid brass pill, ink text) and one secondary (hairline pill), 44px tall minimum.

## Motion
One orchestrated moment: the hero verb underline draws in once, plus the existing hero headline entrance (shorten the 1.0 to 1.8s stagger delays to under 0.8s total). Everything else is state feedback only (hover, press, expand). Remove ambient loops that do not carry meaning: Marquee testimonials pause on reduced motion; Particles and ParallaxBg stop under reduced motion and when the tab is hidden.

## Per-section changes
| Section | Change | Agent |
|---|---|---|
| Tokens, fonts, base CSS | Everything above, plus `:focus-visible`, `:active`, reduced-motion block, `overflow-x: clip`, `dvh` | codex |
| Navbar | Lowercase links in body face, hairline bottom rule, brass focus ring, 44px targets, mobile menu with focus trap and Escape, `aria-expanded` | gemini |
| Hero + HeroText | New headline hierarchy in Instrument Serif, one verb accent, one sentence, primary and secondary action using existing real links, `min-h-dvh`. Keep FlipWords words as they are. | gemini |
| About | Hairline wells, one consistent radius, no card-in-card, left aligned, Geist body; fix straight quotes and the dash (`About.jsx:57-58`) | gemini |
| Projects + Project + ProjectDetails | Row or well layout, tokens instead of default palette classes (`ProjectDetails.jsx:232`), left-aligned text (no `text-justify`), modal focus trap, Escape closes, `aria-modal`, scroll lock | codex (logic) |
| Experiences + Timeline | Hairline timeline using tokens (`Timeline.jsx:40`), no palette literals | gemini |
| Testimonials | Keep every review as found. Quiet well styling, `aria-hidden` on the duplicated marquee row, pause under reduced motion. Owner must confirm these are real (see handoff). | gemini |
| Contact + Alert | Labels and errors in body face, no uppercase (`Contact.jsx:127`, `Alert.jsx:14`), associated `<label>`s, errors next to fields, keep EmailJS logic untouched | codex |
| Footer | Drop the stock "All rights reserved" line only if owner agrees; otherwise keep. Tokens only. | gemini |
| Frameworks, Globe, BalloonGame, Particles, ParallaxBg, Bird | Performance and a11y: lazy-load the Canvas/Globe via `React.lazy` + `Suspense`, `aria-label`/`aria-hidden`, remove `blur-3xl` orbs in BalloonGame, replace colour literals with tokens, remove `font-mono` labels, no `hover:scale-110` on images | codex |

## Acceptance (the orchestrator runs `npm run build`; reviewers also check)
- No new linter FAILs from `node ~/.claude/skills/hallmark/scripts/sloplint.mjs src --genre atmospheric`.
- Contact form still posts through EmailJS; all 8 links still resolve; `src/constants/index.js` unchanged.
- Mobile 375px: no horizontal scroll. Keyboard: all controls reachable and visibly focused.
