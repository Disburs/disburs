# Motion map: landing page, December 2026

Every animation on `/`, where it lives, and the numbers to tweak.

## Stack

| Piece | File | Notes |
| --- | --- | --- |
| GSAP 3.15 + ScrollTrigger + SplitText, `useGSAP` | `lib/motion.ts` | Plugins registered once. Exports `EASE = "power3.out"`, `EASE_HERO = "expo.out"`, and the `MEDIA` queries used by every `gsap.matchMedia()` call. |
| Lenis smooth scroll | `components/motion/SmoothScroll.tsx` | `lerp: 0.1`, anchor offset −96px for the fixed nav. Drives ScrollTrigger from `gsap.ticker`, `lagSmoothing(0)`. Not started under reduced motion. Mounted in `app/layout.tsx`. |
| Reduced motion | all | Each component adds a `MEDIA.reduced` branch: a 0.3s fade or a static final state. Marquee and mobile-menu keyframes are switched off in `app/globals.css`. |
| Mobile (`max-width: 1023px`) | `Showcase`, `Footer`, `Halftone`, `Magnetic` | No pinning, no parallax, no magnetic pull. Reveals and counters still run. |

Rules kept throughout: only `transform`, `opacity` and `clip-path` are
animated; every tween lives inside `useGSAP(..., { scope })` so it is
reverted on unmount; durations 0.6–1.2s; `power3.out` for reveals,
`expo.out` for the hero.

## Hero intro (`components/landing/Hero.tsx`)

One timeline, 1.5s total, runs once on load.

| At | What | Values |
| --- | --- | --- |
| 0.00s | Headline lines mask up | `SplitText.create` with `type: "lines"`, `mask: "lines"`, `autoSplit: true` (re-splits if the font lands late). `yPercent: 110 → 0`, 0.9s, stagger 0.08. |
| 0.30s | Visual clips in and settles | `clipPath: inset(14% 0 0 0)`, `scale: 1.04`, `opacity: 0`, 1.0s. |
| 0.35s | Lead rises | `y: 24`, `opacity: 0`, 0.8s. |
| 0.50s | Buttons rise | `fromTo` `y: 16 → 0`, 0.7s, stagger 0.06. `fromTo`, not `from`: the buttons carry a CSS transition and `from()` would read mid-transition values. |
| 0.80s | Chips rise | `y: 20`, `opacity: 0`, 0.6s, stagger 0.1. |

Reduced motion: lead, buttons and visual fade in over 0.3s; the headline
is never split.

## Scroll reveals (`components/landing/Reveal.tsx`)

Used by every section heading and card. `clipPath: inset(100% 0 0 0)` +
`y: 24` + `opacity: 0` → clear, 0.9s `power3.out`, ScrollTrigger at
`start: "top 88%"`, once. Prop `delay` staggers siblings (0.06–0.1s steps).
Reduced motion: 0.3s fade.

## Nav (`components/landing/Nav.tsx`)

Hides on scroll down past 160px, returns on any scroll up or above 80px:
class `nav-hidden` (`translateY(-110%)`) with a CSS transition. Compacts to
68px with a blurred canvas background past 80px. Mobile menu enters with
the `menu-in` keyframe (0.18s, −6px); no exit animation.

## Logo marquee (`components/landing/LogoMarquee.tsx`)

Two copies of the pill row, `xPercent: 0 → −50`, 40s linear, repeat −1.
On hover `timeScale(0.25)`, back to 1 on leave. Reduced motion: no tween,
the row wraps statically.

## Halftone photos (`components/landing/Halftone.tsx`)

`parallax` prop: `yPercent: −8 → 8` scrubbed over the image's own scroll
span, desktop and motion only. That is a 16% travel, inside the 15%-ish
ceiling the brief set for parallax. Used on the final call to action.

## Pinned showcase (`components/landing/Showcase.tsx`)

The one pinned section. Desktop + motion only.

- Pin: `start: "top top"`, `end: "+=300%"`, `scrub: 0.6`, `anticipatePin: 1`.
- Timeline in four beats (one per step). At beat `i` (i > 0) the plates from
  `i` up move `y: "-=70"` over 1 unit with `power2.inOut`, so the top plate
  ends 210px up. Step `i−1` dims to 0.35 and step `i` lights to 1 (0.3 unit).
  The plate label fades in at `i + 0.3` (0.4 unit). A 0.5 unit beat at the
  end holds the final frame before unpinning.
- Mobile or reduced motion: no pin; plates are set apart at 70% of the lift
  (`lift[i] * 0.7`), all labels and steps visible.

Plate geometry is in `components/landing/PlatesStack.tsx` (`PLATE`,
`SQUASH`, `CX`, `BASE_Y`, viewBox `0 0 780 600`).

## Counters (`components/motion/Counter.tsx`)

Used in Proof (4 s, <$0.01, 0.5%). Counts from 0 to the value when the
element enters the viewport, once. The server renders the final value so
there is nothing to shift. Reduced motion: no count, final value shown.

## Magnetic buttons (`components/motion/Magnetic.tsx`)

Wraps the primary call to action in the hero and the final section.
`quickTo` on x and y toward the pointer by `pull` px (default set in the
component), springs back on leave. Desktop + hover + motion only.

## Footer ghost wordmark (`components/landing/Footer.tsx`)

The large "Disburs." is CSS generated content (so it is not read as text
and not contrast-checked). `xPercent: 4 → −2` scrubbed across the footer,
desktop + motion only.

## Checking it

```sh
npm run build && npx next start -p 3111
node research/landing-2026-12/verify.mjs      # 5 widths, reduced motion, mobile menu
PLAYWRIGHT_BASE_URL=http://localhost:3111 npx playwright test e2e/landing.spec.ts
npx lighthouse http://localhost:3111/ --preset=desktop --view
```

Expected: `verify.mjs` prints `overflow: false` and `errors: []` for every
width, `lines: 0` and `pinSpacer: false` under reduced motion,
`mobileMenuOpens: true`; the three e2e tests pass; Lighthouse desktop
performance 95+, accessibility 100, CLS 0.
