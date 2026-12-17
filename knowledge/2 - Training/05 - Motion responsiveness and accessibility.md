# Motion, responsiveness and accessibility

A premium app must feel stable, legible, and predictable to people who use mouse, keyboard, touch, assistive technology, zoom, or constrained devices. Use WCAG 2.2 AA as the accessibility design and test target; don't claim conformance from a screenshot or automated scan.

## Responsive design

Design the task hierarchy before breakpoints. Test 1440x900, 1280x720, 1024x768, 768x1024, 390x844 and 320 CSS px wide; also 200% browser zoom, 400% equivalent reflow where applicable, long names, translated text, large text, mobile landscape and opened keyboard. These are target review fixtures, not layout breakpoints. Choose breakpoints from content pressure. The page should remain useful, even if the editor switches to a list. Horizontal scrolling can be appropriate for genuinely two-dimensional data/canvas, but set a visible, labeled region and provide an accessible alternative.

Use responsive grid (minmax(0,1fr)), fluid container widths, flex-wrap, text wrapping, and max constraints. Use dynamic viewport units for mobile overlays with fallback. Do not set global overflow-x hidden to conceal clipped buttons. Respect safe areas. Multi-pane turns into side drawer or separate inspector at narrow sizes. Touch targets generally at least 44 CSS px as Fortify preference; standard AA target minimum 24x24 or required spacing/exceptions. Preserve labels and reduce columns instead of shrinking all fonts. Sticky bars should leave focus visible when navigating.

## Accessibility acceptance

- Text contrast: WCAG AA 4.5:1 for ordinary text, 3:1 for qualifying large text. UI boundaries/necessary graphical parts need 3:1 against adjacent colors when required by non-text contrast. Test actual composites, not just unblended raw tokens. Placeholder and disabled treatment must still allow comprehension; inactive components have specific WCAG exceptions, but usability matters.
- Color cannot be the only carrier of status; combine label, icon, shape, or pattern. Use readable graph labels and alternate values.
- Keyboard: navigate all interactive controls in logical order; no traps except contained modal with dismissal, clear focus ring (aim 2 px with offset) and no obstruction by sticky bars. Keyboard support includes links, tabs, comboboxes, menus and dialogs. Use semantic HTML first and do not mix ARIA roles without implementing their behaviors.
- Landmarks: one main, descriptive page title, logical heading order, navigation label where multiple navs exist, skip link if appropriate. Dynamic page changes should not leave screen-reader context ambiguous.
- Inputs: visible labels, hints associated with aria-describedby, clear error and correction, preserve input, avoid placeholders as sole label. Async messages use a polite status region unless urgent; avoid reading streaming text on every token.
- Modal: label via visible title, initial focus appropriate to action, trap only when modal, background inert, Escape where safe, restore focus or a logical next target. Nonmodal panel permits background access. Do not use aria-modal on a floating widget that doesn't actually trap.
- Images: meaningful alt, decorative empty alt, no text baked into screenshots as sole content.
- Verify text resize and 320 px width without loss of functionality. Do not disable pinch zoom.
- Use automated tools as one layer (axe/Playwright or similar), keyboard manual pass, screen reader checks on main journey, and contrast inspection. Test actual states including errors and overlays.

## Motion vocabulary

Motion should explain change. For routine hover/focus use 120–180 ms; selection 150–200 ms; panel enter/exit 180–260 ms; heavier rearrangement ~220–320 ms when it benefits orientation. Start with ease-out on enter, ease-in on exit, no excessive bounce; these are proposed ranges. Keep focus and interaction ready even while animation occurs. Animate transform/opacity where appropriate and watch GPU/compositor memory. Never animate height for every navigation row if it causes layout jitter. Loading spinner or skeleton communicates progress; if actual progress cannot be known use indeterminate and explain. Avoid full-screen ambient movement behind tasks, looping glitter, glowing every card, rotating logos and count-up charts that change perceived values.

CSS baseline:
```css
.control { transition: background-color 150ms ease, border-color 150ms ease, box-shadow 150ms ease; }
@media (prefers-reduced-motion: reduce) {
  .control, .panel-enter { animation: none; transition: none; }
}
```
Use preference handling on real canvas and scroll animations too. Do not automatically turn reduced motion into removing necessary feedback. If using continuous promotional hero visuals, provide a still fallback, stop offscreen and honor hidden tabs. Avoid layout ancestors with transform/filter that accidentally bind position:fixed children to a local container. CSS stacking order is a deliberate small scale: base 0, sticky headers 10, popovers 30, global dock 40, modal 50, urgent toast as appropriate. This is proposed; align with existing overlay layers to avoid conflicts.

## Contrast and overlays checklist

Render modal and glass panel against darkest and brightest underlying UI in both modes. If unsupported blur, solid fallback should look intentionally designed; check text and controls. Verify outside click semantics, focus, Esc, scroll lock, multiple popovers, and nested dialogs. Test on 390 viewport with virtual keyboard and safe-area bottom padding. Test reopening after navigation, lazy import rejection, streaming, long history, long unbroken links, and unsaved draft. Scroll only within expected transcript area rather than whole workspace. Avoid fake shadow glow to compensate for weak grouping.

## Browser interaction verification

Click first, then keyboard and touch. Test browser back/forward, direct nested routes, reload on selection, rapid navigation and multiple provider responses arriving out of order. Ensure stale requests do not overwrite newer selection. Review reduced-motion and light/dark across screen widths. Check for console exceptions, hydration mismatch, hidden overlay intercepting clicks, and unintended scroll. For workflow canvas, verify zoom, pan, fit, keyboard selection and accessible list. Document what passed, fixtures, browser, viewport and what needs real-provider verification.

Sources: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [W3C what's new](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/), [dialog APG](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), [MDN reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion), [MDN backdrop-filter](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backdrop-filter), [Playwright accessibility testing](https://playwright.dev/docs/accessibility-testing), [Apple layout](https://developer.apple.com/design/human-interface-guidelines/layout).
