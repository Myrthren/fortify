# Fortify visual system

**Design direction:** Quiet, premium monochrome business software with purposeful material depth. The supplied images imply a polished, instrument-like workspace, while the user's latest direction favors black dark mode, light mode, white accents and selective transparency. This is a proposed target for future implementations; current DESIGN.md and CSS remain authoritative for existing behavior until a design change is approved and implemented.

## 1. A semantic system rather than scattered colors

Give tokens meaning. A component consumes surface, text, border, status and focus roles. It should not invent a visual palette each time. Start with the following suggested palette and test it in real renders, including blended surfaces. Values are proposed, not extracted from the images.

| Role | Dark | Light | Purpose |
|---|---|---|---|
| canvas | #080809 | #F3F3F5 | Main app substrate |
| rail | #101011 | #ECECEF | Utility surface |
| surface | #151517 | #FFFFFF | Content panel |
| elevated | #1D1D20 | #FFFFFF | Selected/raised material |
| recessed | #0C0C0E | #E6E6E9 | Inputs or tool recess |
| text | #F5F5F6 | #151518 | Primary reading |
| secondary | #B4B4BC | #505059 | Supporting |
| muted | #9696A0 | #686871 | Dense metadata; verify contrast |
| border | #29292D | #D7D7DD | Decorative separation |
| control boundary | #727279 | #767681 | Necessary boundary when no other shape cue |
| action fill | #F2F2F3 | #17171A | Primary action |
| action ink | #161618 | #FFFFFF | On primary |
| focus | #FFFFFF | #34343A | Focus ring, separated by gap |
| error | #F87171 | #B42318 | Error text/status; verify per surface |
| success | #86D6A1 | #17643C | Success text/status; verify per surface |
| warning | #F2BD75 | #935500 | Warnings; verify per surface |

Decorative 1 px border may have low contrast when purely ornamental; required control edge, focus and meaningful graphical objects must meet accessibility requirements. Never assume the table passes on every gradient, composite or text size. Use calculated contrast and rendered samples.

Primitive scale: neutral swatches first; aliases second; component roles third. The same semantic token changes via the active theme. Keep dark and light layout equivalent unless content requires otherwise. User preference overrides system preference where implemented; persist safely and avoid first-paint flicker. Remove obsolete duplicate theme modes only during a separately scoped migration with compatibility strategy.

## 2. Typography and density

Use existing self-hosted fonts first (Archivo and Inter Tight in current DESIGN.md). Prefer approximately weight 600–700 for dashboard title, 500–600 for nav and compact headings, 400–500 for body. Use brand-heavy display weight in marketing sparingly; don't use heavy Archivo for each label. Confirm actual font rendering and weight availability. Never assume a screenshot uses a specific commercial font.

| Role | Proposed size / line-height | Weight and treatment |
|---|---|---|
| marketing heading | clamp(36px, 5vw, 64px) / 1.04–1.12 | 650–800, restrained tracking |
| workspace title | 26–32 / 1.18–1.25 | 600–700, tight tracking |
| section title | 17–20 / 1.3 | 600 |
| card title | 15–16 / 1.4 | 550–650 |
| normal text | 14–16 / 1.5 | 400–500 |
| nav | 13–14 / 1.4 | 500 |
| metadata | 12–13 / 1.45 | 400–500 |
| tiny label | 11–12 / 1.4 | use sparingly |
| major metric | 28–36 / 1.15 | 550–650, tabular numbers |

One display type and one body type suffice. Use monospace for actual code, identifiers, times or technical metadata requiring alignment, not automatic decoration. Use uppercase only for short group overlines. Long reading measure 55–75 characters as a starting point; don't fix a width that breaks translations or resizing. Text wraps at large zoom. Avoid low-contrast gradients on text; preserve normal body legibility.

## 3. Geometry and system

Use 4 px baseline rhythm with steps 4, 8, 12, 16, 20, 24, 32, 40 and 48. A 2 px optical adjustment can correct misaligned icon shapes; document exceptions. Desktop app rail 216–248 px, collapsed rail 64 px when valuable; wide workspace content padding 24–32 px; compact phone padding 16 px. Header 48–56 px. Align page title, toolbar, and content. Content max width depends on task: text forms around 640–760 px, overview around 1200–1440 px, workflow fills available canvas.

Radius: 6 px icons/small controls, 8–10 px standard inputs/buttons, 12–16 px cards, 20–24 px modal. A large outer frame is not a global radius requirement. Use pills for compact view switches or distinct statuses only. Icon size 16–20 px; touch hitbox preferably 44 px. Ensure 24 px minimum target or qualifying spacing under WCAG 2.2 AA, with exceptions only when applicable.

## 4. Materials, light direction, textures

Define an elevation ladder: L0 canvas; L1 solid rail/content; L2 interactive selected controls; L3 floating menus, inspectors; L4 modal. Differentiate with fill and outline first; shadows reinforce elevation. One border per edge. A small inset top glint suggests light from upper left. Quiet card gradient maybe #1C1C1F to #151517. Light mode uses subtle white surface, gray canvas and translucent dark shadow.

Illustrative CSS for a raised control (adjust to actual component tokens):
```css
.fortify-control-raised {
  background: linear-gradient(158deg, var(--surface-elevated), var(--surface));
  border: 1px solid var(--border);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.055),
              0 2px 8px rgb(0 0 0 / 0.18);
}
.fortify-control-raised:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 3px;
}
```
Avoid stacking shadows on every nested card, opaque black halos, large diffuse glow around all controls, neon gradients, bevels in ordinary tables, and intense animation. Add a local radial silver accent only for selection, hero explanation, or a focal control; it should not bleach adjacent text. Avoid applying visual effects to layout ancestors that create unexpected containing blocks for fixed overlays.

Glass: use on transient utility surfaces with a substantial opaque backing (start around 88% dark surface), 12–20 px backdrop blur, 1 px boundary and normal foreground text. Enable only if supported; solid base otherwise. Test contrast against worst background and cost on real mobile. Do not put blur behind every row or a full screen scrolling content layer. Never rely on blur as the only separation.

Texture: a quiet dot grid only for actual canvas navigation or strategic product illustration. CSS is sufficient for simple decorative materials, and licensed or original image assets provide real content when needed. Decorative grain should be nearly invisible; reserve dramatic effects for marketing.

## 5. Meaningful color, graphics and images

Fortify brand accent is white/silver in dark mode and graphite in light mode. A well-defined green/red/amber may still communicate positive/negative/warning; add labels or icons. Charts can use a small readable series palette if multiple series are necessary. Do not recolor every external logo, distort marks, or use generic neon illustrations to fill empty spaces. Product previews should show real or clearly labeled illustrative data and actual functionality. Use original Fortify/Halo assets with clear provenance.

## 6. System integration in this repo

Review web/app/layout.tsx and its CSS import order, especially globals.css, command-theme.css, immersive-theme.css, classic-theme.css, public-navigation.css and fortify-finish.css. Dashboard imports added layers. A selector override may alter an entire page or theme. Inspect computed styles before changing. Consolidate tokens in the existing architecture, migrate components in batches, and preserve old settings values until migration is proven. Update DESIGN.md after an accepted system-level change and product facts in the vault. Do not add another global theme stylesheet to mask conflicting rules.

## Pass conditions

- At 1440 and 390 px, the dominant task is evident, navigation aligns and there is no clipping.
- Rest, active, hover, focus, disabled, loading and failure states remain distinct with stable geometry.
- Dark/light screenshots have equivalent reading order and semantic color roles.
- No unnecessary decorative elements, poorly contrasted body text, excessive shadows, overlapping alpha borders or oversized empty dashboard blocks.
- Test computed contrast and zoom; screenshots alone do not establish conformance.

Sources: [Apple layout](https://developer.apple.com/design/human-interface-guidelines/layout), [materials](https://developer.apple.com/design/human-interface-guidelines/materials), [typography](https://developer.apple.com/design/human-interface-guidelines/typography), [Vercel Geist colors](https://vercel.com/geist/colors), [Linear redesign](https://linear.app/now/how-we-redesigned-the-linear-ui), [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [MDN backdrop-filter](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backdrop-filter). These are transferable principles; the specific values are Fortify proposals.
