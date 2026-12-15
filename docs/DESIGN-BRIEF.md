# Design brief v2: Bharath S portfolio ("Zenith")

This is a **restyle and polish that keeps the site's identity**, not a new look. It supersedes brief v1 (violet/brass/Instrument Serif is cancelled).
Evidence: the page was rendered and screenshotted at 1150px. Hallmark sloplint baseline: 14 FAIL, 3 REFLEX, 18 WARN (`.hallmark/before.txt`).

## What stays (the identity)
- The **teal mountain-and-birds hero** (`ParallaxBg`, `background-tempt-*.png`, the `Bird` 3D model) is the signature. It stays. The hero text sits over a light sky, so add a token-based scrim for contrast (see Hero).
- The **dark teal-black ground**, the **teal/aqua accent**, and the **Funnel Display** font (the project's own chosen face). Do not swap fonts.
- The **bento About grid** (Great Wave card, balloon game, globe, status, tech stack) and the **project rows**.
- All copy and data. All wiring.

## What changes
Consistency, hierarchy, contrast, accessibility, motion discipline, performance, and removing generated-looking tells. The page must feel like one system instead of several effects.

## Hard rules for every task
1. **Content is the user's real résumé.** Do not edit `src/constants/index.js`. Invent no project, metric, testimonial, logo, date, claim, button or link. Do not reword copy except where a rule below names it. Changing letter case or removing a glued arrow is styling and is allowed.
2. **Keep wiring**: every link, form field, handler, id, `key`, `name`, route and the EmailJS flow in Contact.
3. **Stay inside your `scope` paths.** No git commands, no commits (the orchestrator commits), no new dependencies.
4. Colours only via the tokens below. No hex, `white` or `black` literals outside the token block. Tailwind default palette classes (`red-500`, `neutral-300`, etc.) are replaced with token classes.
5. Motion: `transform` and `opacity` only. Never `transition: all`. Never animate width/height/top/left. Every animation has a `prefers-reduced-motion: reduce` fallback. Content visible without animation finishing.
6. Every interactive element: visible `:focus-visible` ring (2px accent, 2px offset, instant) and an `:active` state.
7. `overflow-x: clip` on `html` and `body`; never `overflow-x: hidden`, never `100vw` widths.
8. Heights in `dvh`/`svh`, not `vh` / `min-h-screen`.
9. Labels, captions, tags, nav links: sentence case, one step smaller, **no uppercase, no letter-spacing**. No middle-dot-joined strings, no arrows glued to link text (drop the `→` in "Read More →" and keep the text), no emoji icons, no decorative status dots.
10. One radius per nesting level (12px surfaces, 999px pills). Never a card inside a card. No purple-to-blue gradients. No blurred glow orbs (`blur-3xl` fills).
11. Icon-only buttons, `<svg>` and `<canvas>` get `aria-label` or `aria-hidden="true"`.
12. Typographic quotes (’ “ ”) in prose; no em or en dashes in copy (comma, colon or full stop; change nothing else in the wording).
13. Text contrast 4.5:1 minimum against its actual background.

## Tokens (task T1 owns; everyone else consumes)
Keep the existing token names working (aliases) so nothing breaks mid-redesign. Add and use these. Values are oklch, tuned to the existing teal-black look:

```
--color-paper:    oklch(13% 0.02 215)   page ground (replaces #03070b)
--color-paper-2:  oklch(17% 0.025 215)  wells, bands
--color-paper-3:  oklch(22% 0.03 215)   raised surface
--color-ink:      oklch(96% 0.01 200)   headings, body (replaces pure white)
--color-ink-2:    oklch(85% 0.015 205)
--color-muted:    oklch(70% 0.03 210)   labels, captions
--color-rule:     oklch(28% 0.03 215)   hairlines
--color-rule-2:   oklch(38% 0.04 212)   control edges
--color-accent:   oklch(80% 0.13 190)   teal/aqua: primary fill, focus ring, links on hover
--color-accent-ink: oklch(15% 0.03 215) text on accent fill
--color-live:     oklch(80% 0.15 155)   "open to opportunities" status only
--radius-card: 12px   --radius-pill: 999px   --rule-hair: 1px
--shadow-card: 0 28px 64px -30px oklch(4% 0.02 215 / 0.8)
```
Old names (`aqua, mint, sun, sand, sandstone, amber, brimstone, coral, royal, lavender, fuchsia, orange, midnight, navy, indigo, storm, primary`) stay defined as aliases to the nearest token above, so no file breaks. T1 also adds: `.btn`, `.btn--primary` (accent fill, accent-ink text, pill, 44px), `.btn--secondary` (hairline pill), `.well` (paper-2, 1px rule, 12px radius), global focus/active/reduced-motion rules, and the heading utility `.text-heading` (Funnel Display, weight 600, `clamp(2rem, 4vw, 3.5rem)`, line-height 1.05, `text-wrap: balance`).

## Type
Funnel Display only. Scale: hero name `clamp(2rem,4vw,3rem)`; hero flip-word `clamp(3.5rem,9vw,7rem)` weight 800; section heads `.text-heading`; body 16px/1.6, measure under 70ch; labels 14px muted. Left aligned except the hero on mobile. One weight and one colour per heading.

## Hero (identity piece)
Keep the mountains, birds, "Hi, I'm Bharath S / A builder of / FlipWords / software & data products" exactly. Fix: (a) add a token scrim (a gradient from `--color-paper` at ~70% opacity on the left and bottom to transparent) behind the text so contrast is 4.5:1 over the sky, (b) tighten the line spacing so "Hi, I'm Bharath S" and "A builder of" do not collide, (c) `min-h-dvh`, no `100vw`, (d) entrance delays under 0.8s total, (e) no new buttons or sentences (the nav already holds the actions). The FlipWords word is the hero's single emphasis; no extra accented word.

## Per-section changes
| Section | Change |
|---|---|
| Navbar | Floating nav over content is unreadable where it overlaps cards (seen at About). Give it a solid-enough token background (paper at 80%, hairline bottom rule, no see-through blur over text), sentence-case links, 44px targets, mobile menu with `aria-expanded`, Escape to close |
| About bento | One radius, hairline wells, no card-in-card, readable caption text on the Great Wave card via a token scrim; fix straight quotes and the dash in "Bengaluru, India, working with teams anywhere" style lines (wording unchanged apart from punctuation) |
| Balloon game | Title "POP THE BALLOONS!" to sentence case, labels not `font-mono`, tokens instead of literals, remove glow orbs, `aria-label` on the svg, nothing changes in gameplay |
| Projects | Keep rows. Tag pills use tokens; "Read More" without the arrow glyph; modal: `role=dialog`, `aria-modal`, focus trap, Escape, scroll lock, left-aligned text |
| Experiences / Timeline | Hairline timeline in tokens, no default palette classes |
| Testimonials | Keep every review exactly; hairline cards, token fades, duplicate marquee row `aria-hidden`, marquee stops under reduced motion. Owner to confirm these are real. |
| Contact | Real labels, accent focus ring, errors beside fields in sentence case, EmailJS untouched |
| Footer | Tokens only; keep every link and line |
| Effects | Lazy-load the three.js canvas and Globe, stop Particles/ParallaxBg under reduced motion or hidden tab, no `hover:scale-110` on images |

## Acceptance
- `npm run build` passes; no new sloplint FAILs on touched files.
- All links and the EmailJS form still work; `src/constants/index.js` unchanged.
- 375px: no horizontal scroll. Keyboard: every control reachable and visibly focused.
