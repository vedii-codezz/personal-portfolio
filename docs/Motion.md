# Motion

Motion is a supporting element, not decoration. Every animation must help the reader understand order or focus. Use Motion (framer-motion) for component animation and plain SVG stroke-dash for the alpona and lotus line drawings.

## Sequence on first visit
1. **Preloader (0 to ~2.2s):** a lotus draws in one continuous stroke, then fills with rose at low opacity. The page is blank ivory behind it.
2. **Handoff (~2.2 to 2.6s):** preloader lifts or fades out.
3. **Hero name (starts ~2.4s):** name fades and rises (12px), 500ms.
4. **Portrait (~2.9s):** fades in (~600ms) after the name. Portrait is the last element to appear.

Total to fully settled hero: about 3.5s (was ~4.2s while letter ornaments drew between name and portrait; they are deferred). The name is readable from ~2.4s.

Preloader runs once per session. Use `sessionStorage` to mark it played. A return visit in the same tab shows the hero immediately.

## Scroll behaviour
- **Alpona dividers:** between sections, a brook-green stroke draws from 0% to 100% as the divider crosses the middle of the viewport. Scroll-linked, not time-based.
- **My Story vine:** the vine stroke draws as the reader scrolls through the section. Each chapter's lotus fills (petal to rose) when its node enters the viewport. Each lotus animates once.
- **Reveal:** text blocks fade in with 16px rise, once, when 20% visible. No re-trigger on scroll up.

## Interaction
- Buttons and links: colour and underline transitions, 150ms ease-out.
- Work cards: top rule grows from left, 200ms.
- No hover-only information. Everything reachable by keyboard shows the same state on focus.

## Timing and easing
| Type | Duration | Easing |
|---|---|---|
| Micro (hover, focus) | 150ms | ease-out |
| Reveal | 500 to 700ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Stroke draw | scroll-linked or 1200 to 1800ms | ease-in-out |
| Preloader total | under 2.4s | as above |

Do not animate: layout properties (width, height, top, left), box-shadow, or filter on large areas.

## Reduced motion
When `prefers-reduced-motion: reduce`:
- Skip preloader. Show hero immediately.
- Stroke draws render fully drawn (static): alpona dividers, the vine and the lotuses.
- No vine animation. All three chapters visible at once.
- Reveal becomes a plain opacity change with no movement, or none.
- No looping or autoplay motion anywhere.

Implement with one shared hook in `lib/` and CSS media query fallback.

## Performance budgets (targets, verify in Phase 6)
- Preloader and hero LCP: under 2.5s on a mid-range phone on 4G (Lighthouse mobile).
- Cumulative Layout Shift: under 0.05.
- Total JS on first load (gzipped): under 150 KB, including Motion. Check after Phase 3.
- Animated elements: at most ~10 on screen at once. No animation of more than 2 large SVGs at the same time.
- Animation frame budget: 60fps on mid-range Android. Only `transform` and `opacity` animated.
- Each alpona or lotus SVG: under 20 KB. Preloader lotus under 10 KB.
- No video or Lottie files in v1.
- Fonts: Cormorant woff2 is 116.6 KB (both styles). Lora is managed by `next/font/google`. Target total font weight under ~250 KB; measure in Phase 6.

## Open motion questions
- Does the preloader show a skip control for slow connections? Proposal: yes, after 1s, a small text button "Skip" in the corner. TODO: ask Vedii.

## Deferred: letter ornaments (revisit after launch)
The letter-ornament and hero-flourish stroke-draws (flourish 900ms, then each letter ornament 600ms with a 120ms stagger, between the name and the portrait; section-title ornaments drawn once on enter) are shelved. They are not in any phase. Spec kept in `Design.md`.
