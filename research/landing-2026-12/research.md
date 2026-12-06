# Landing page research — Disburs, December 2026

Phase 1 of the redesign brief. Everything below was looked at live in Chrome on
6 December 2026 at 1383 px wide. Screenshots are in [`shots/`](shots/); the
numbers (type sizes, colours, libraries) were read from each page's computed
styles, not guessed.

Galleries swept: Awwwards (Sites of the Day), Land-book (fintech search),
Siteinspire, Lapa Ninja (finance). Godly and the GSAP showcase refused the
browser extension, as did Deel and Stripe, so they are not in the set.

Live sites opened: **11** (AllScale, Griffin, zerohash, Mercury, Ramp, Bridge,
Polar, Rise, Toku, Finofo, and the current disburs.xyz as baseline).
Shortlisted: **5**, AllScale included.

---

## The shortlist

### 1. AllScale — allscale.io (the anchor)

![hero](shots/allscale-01-hero.jpg)
![second hero](shots/allscale-02-second-hero.jpg)
![products](shots/allscale-04-products.jpg)
![advantages](shots/allscale-06-advantages.jpg)
![cta steps](shots/allscale-12-cta-steps.jpg)
![ghost wordmark](shots/allscale-13-big-wordmark.jpg)

| | |
|---|---|
| Type | **Stack Sans Text** for everything, weights 200–500. Buttons in Archivo. |
| Scale | H1 58 px / 70 px, tracking −2.32 px (−0.04 em), weight 400. Section H2 also 58 px, so hero and sections carry the same weight. Small H2 32 px. Body **14 px / 21 px**, very small and grey. |
| Grid | Content max ~1180 px, cards in 2 columns with 24 px gutters. Dashed vertical guide lines visible in the hero gutters. |
| Spacing | Sections 700–1300 px tall. Big gaps (160 px+) between section title and content. |
| Palette | #000 ink, **#46A364** green accent (32 uses, mostly buttons and chips), #555 secondary text, #EFEFEF / #F7F7F7 card fills, pure white page. |
| Radius | 31 px pill buttons, 10 px cards, 50 % avatars. One shadow: soft 0 10 30 at ~6 %. |
| Imagery | Real photos of people at laptops, **halftone / dither texture** over every photo and gradient, tilted like polaroids in the hero, colour-tinted (mint, orange, violet, blue) per card. Product UI drawn in page, not screenshots. Money-counter and cash-stack photos, cut out, as section icons. |
| Stack | Webflow + **GSAP + Lenis** smooth scroll. Page 8,615 px. |

Animations:
1. **Hero polaroids** — trigger: load. Three tilted photos fade up with a slight rotate-to-rest, ~0.8 s, staggered 0.1 s, expo-out. Premium because the rotation settles instead of just appearing.
2. **Mint gradient band** — trigger: scroll into view. The dithered mint blob is a static image but the dashboard panel slides up 60 px under it with a soft mask, 0.9 s. Feels premium because the panel overlaps the band edge.
3. **Logo marquee** — linear, pill-shaped cards, ~40 s per loop, pauses on hover.

Borrow: halftone texture as the anti-AI signature, pill logo cards, giant ghost wordmark before the footer, the dark numbered-steps panel with a tinted image on the left, 14 px body with 58 px display.
Avoid: the second "hero" (two heroes in a row dilutes the first), 2×2 product cards with "Learn more" on every card, the floating chat bubble.

---

### 2. Griffin — griffin.com

![hero](shots/griffin-01-hero.jpg)
![pinned stack](shots/griffin-02-pinned-stack.jpg)
![pinned step 2](shots/griffin-03-pinned-step2.jpg)

| | |
|---|---|
| Type | **Cambon** (serif, weight 300) display + **Söhne** body + **Söhne Mono** uppercase labels. |
| Scale | H1 72 px / 72 px, −1.44 px tracking. Body **20 px / 28 px** (the largest body in the set, reads calm). Labels 14 px mono, uppercase, letter-spaced. |
| Palette | Cream **#F9F5EF** paper, ink #0C0C0B, warm greys #959089 / #D4CFC6 / #E6E1D9. Links the old-web blue #0000EE as a deliberate quirk. |
| Imagery | No photography. Line-drawn isometric plates on a dot grid, an ASCII noise field under the hero, monochrome logo wall in a ruled table. |
| Stack | Next.js, canvas for the ASCII field. 9,353 px. |

Animations:
1. **Pinned stack explode** — trigger: scroll, scrubbed. Left column is a sticky list "01 YOUR APP … 04 OUR BANK LICENSE"; as you scroll, four isometric plates separate vertically and the active step's heading swaps in. Duration tied to ~300 vh of scroll. Premium because the illustration *is* the explanation, and it is drawn in the same line weight as the type.
2. **ASCII field** — trigger: mouse. Characters near the cursor brighten, decay over ~0.6 s. Cheap to run, very ownable.
3. **Step indicator** — trigger: step change. The active bullet gets a 2-ring pulse, 0.4 s, power3-out.

Borrow: the pinned stack is almost exactly our hero illustration (four glass plates). Mono uppercase labels. Serif display over sans body. Cream instead of white.
Avoid: all-dark page (ours is light), the hero's three-line paragraph.

---

### 3. zerohash — zerohash.com

![hero](shots/zerohash-01-hero.jpg)
![dark band](shots/zerohash-03-dark-band.jpg)
![industries](shots/zerohash-04-industries.jpg)

| | |
|---|---|
| Type | **Hauora** 600 display, 400 body; IBM Plex Mono for eyebrow labels. |
| Scale | H1 60 / 66. H2 36 px (small). Body 16 / 25.6. |
| Palette | #1C1C1C ink, **#143720** deep green band, **#85F382** mint on dark, #E7E7E7 fills. Light and dark bands alternate. |
| Imagery | Dot-matrix illustrations in green (a coin, a card, a chart) that read as data. Logo wall in two rows, monochrome. |
| Stack | Webflow + GSAP ScrollTrigger + three.js canvas. 9 background videos. 8,820 px. |

Animations:
1. **Card stagger** — trigger: section enters. Three cards fade from 0 → 1 and rise 24 px, staggered 0.15 s, 0.8 s, power3-out. The third card is still mid-fade when the first lands, which gives the "designed" feel.
2. **Dot-matrix reveal** — the dots draw in radially over 1 s on first view.
3. **Horizontal card rail** with arrow buttons, snap scroll.

Borrow: the deep green band with mint type (our ink-deep + mint already do this), eyebrow labels in mono, dot-matrix style for icons.
Avoid: the cookie wall, 9 videos, centred hero.

---

### 4. Mercury — mercury.com

![hero](shots/mercury-01-hero.jpg)
![dashboard](shots/mercury-03-dashboard.jpg)
![feature list](shots/mercury-04-feature-list.jpg)

| | |
|---|---|
| Type | **Arcadia** (custom), display weight 480, body 360–420. |
| Scale | H1 51 / 56 (small for a hero; the image does the work). H2 42. Body 14. |
| Palette | #EDEDF3 light lavender-grey, #5266EB blue, deep navy #14141F product band. |
| Imagery | A real photograph (a desk on a hillside) that cross-fades to a laptop, then the laptop's screen fills the viewport with a drawn-in-page dashboard. |
| Stack | Next.js, canvas. 13,269 px. |

Animations:
1. **Hero to product** — trigger: scroll, scrubbed over ~200 vh. Photo → laptop → dashboard zoom. Premium because it is one continuous camera move, not three sections.
2. **Feature accordion** — click/scroll. Left list, right panel swaps with a 0.4 s crossfade and 12 px slide.
3. **Numbers** count up on view.

Borrow: the single continuous move from hero visual into product UI; the two-column feature list with a swapping panel.
Avoid: the length (13 k px), the hero photo (too lifestyle for payroll).

---

### 5. Finofo — finofo.com

![hero](shots/finofo-01-hero.jpg)
![pinned](shots/finofo-02-pinned.jpg)
![pinned b](shots/finofo-03-pinned-b.jpg)

| | |
|---|---|
| Type | **Satoshi** 500 display, DM Sans body. |
| Scale | H1 74 / 77, −2.37 px tracking. H2 56 px. |
| Palette | #1F1D1C ink, warm greys #A8A6A2 / #6B6A68, **#F3F2F0** paper. Illustration adds one muted blue. |
| Imagery | One isometric city, line-drawn, that stays pinned while four headlines cycle on the left. Paper sheets blow off the roofs as the story moves. |
| Stack | Canvas, custom. 21,683 px (too long). |

Animations:
1. **Pinned city** — scrubbed. Headlines fade through (0.5 s) while the city camera tracks ~10 %. Premium because the illustration changes state (papers → clean roofs) to match the copy.
2. **Hero** — headline lines mask up, 0.9 s, staggered 0.08 s; illustration scales from 1.04 → 1 over 1.2 s.
3. **Nav** shrinks to a floating pill after 80 px.

Borrow: the floating pill nav, the hero mask-up with a settled illustration, warm paper background.
Avoid: 21 k px of pinned sections; one pinned moment is enough.

---

## The rest (opened, not shortlisted)

| Site | Type / scale | What stood out | Why not shortlisted |
|---|---|---|---|
| Ramp | Lausanne 400 64 px, Inter 14 | Live "agents at work" stat ticker; bento cards with product UI inside; monochrome logo grid | Too dense; ours needs more air |
| Bridge | ABC Diatype 83 px, −2.88 px; mono labels; #40CFFF accent | Shortest page in the set (4,551 px) and still complete; ruled 2-column solution lists | Cookie wall; diagram hero is API-first |
| Polar | PP Neue Montreal, H1 only **36 px** | "01 Usage Billing" numbered feature steps in two columns; grain texture | All-dark; headline too small for a payroll pitch |
| Rise | HK Nova Bold 72 px, #5E59EB | Gradient product cards | Blur-in word reveals and purple gradients: the AI tells the brief forbids |
| Toku | Interdisplay 60 px, −2.1 px | Proof row "100+ / 200+ / Itemized / 150M+" under thin rules | Generic SaaS grid |

Baseline, current disburs.xyz: Playfair Display + Archivo, white page, mint pills, the plates hero, drawn dashboard, ledger comparison. See `shots/disburs-current-*.jpg`. It is already closer to this set than the September version, but it has no texture, no pinned moment, no proof row, and its type scale is the same in every section.

---

## Patterns that repeat across the best five

1. **One accent, used sparingly.** Green or blue on buttons and chips only. Body text is grey, never black.
2. **Display 58–74 px, tracking −0.03 to −0.04 em, weight 300–500.** Nobody uses bold. Body is either tiny (14 px, AllScale, Ramp) or generous (20 px, Griffin). Both work; the middle (16–17 px) looks like a template.
3. **Mono uppercase eyebrow labels** on four of five (Griffin, zerohash, Bridge, Polar). Cheap, instantly "designed".
4. **Texture beats flat colour.** Halftone (AllScale), grain (Polar), dot grid (Griffin, zerohash), paper (Finofo). This is the single biggest difference from AI-generated pages.
5. **Exactly one pinned storytelling section**, left list + right illustration that changes state (Griffin, Finofo, Mercury). Finofo shows what happens when you do four.
6. **Product UI is drawn in the page**, never a screenshot. Ours already is.
7. **Logo wall as pills or a ruled table**, monochrome, slow marquee.
8. **A big moment before the footer**: AllScale's ghost wordmark, Bridge's full-width CTA.
9. **Short pages win.** Bridge 4.5 k, AllScale 8.6 k. Finofo at 21 k is the warning.
10. **No numbered circles, no 3-column icon grids.** Steps are a ruled list (AllScale's "1. Sign up / 2. Bill anyone / 3. Get paid" in a dark panel).

---

## Two directions

### A. Halftone (AllScale, literal)
White paper, Disburs mint as the one accent, **halftone-dithered photography** of real teams and contractors tinted mint and cream, tilted polaroids in the hero, pill logo marquee, a mint gradient band carrying the drawn dashboard, a dark ruled steps panel, and the ghost "Disburs." wordmark before the footer. Fonts: keep Playfair Display + Archivo (already on the site and the social kit), or switch Archivo for General Sans from Fontshare for a closer AllScale feel. Pinned moment: our four plates explode into Treasury / Agent / Approval / Payout, borrowed from Griffin, inside the mint band.

*Rationale:* it is the brief's own pick, and halftone is the most ownable anti-AI signature in the set.

### B. Paper and ink (Griffin-leaning)
Cream **#F6F3EC** page, ink #0E1A14, mint reserved for one CTA and the "Proof verified" chips, serif display over sans body, Söhne-style mono labels, line-drawn isometric plates on a dot grid, no photography at all, ruled tables for logos and proof numbers.

*Rationale:* quieter and more "privacy" than A, and nothing on it can look stock.

### Recommendation: **A, with B's pinned plates section and mono labels.**

You chose AllScale, and A honours that. The two things worth taking from B are the Griffin-style pinned stack (our hero illustration already is four stacked plates, so the feature showcase writes itself) and the mono eyebrow labels. Everything else stays AllScale: white page, mint accent, halftone photos, pill logos, ghost wordmark.

Proposed page order (adjusted from the brief after the research):

1. Nav, minimal, hides on scroll down, returns on up, becomes a pill after 80 px (Finofo).
2. Hero: headline left, two halftone polaroids right, one CTA. No second hero.
3. Logo marquee in pills (Stellar, USDC, Didit, pilot companies).
4. Three benefits, each a tinted halftone card with drawn UI (AllScale products grid, but 3 not 4, no "Learn more").
5. **Pinned stack**: the plates explode as the copy steps Fund → Prepare → Approve → Paid.
6. Public ledger vs Disburs comparison (already built, keep, add mono labels).
7. Proof row under thin rules (Toku), counters on view.
8. Dark ruled steps panel with CTA (AllScale "Your Dollar Account is Waiting").
9. Ghost wordmark, then footer.

**Waiting for your pick: A, B, or A-with-B as recommended.**
