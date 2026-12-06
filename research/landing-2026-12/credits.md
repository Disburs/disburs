# Credits: landing page, December 2026

Every photograph on the landing page is a real photo, downloaded and served
locally from `public/photos/` as WebP through `next/image`. Nothing is
generated. The halftone look is applied in CSS (`.halftone` in
`app/globals.css`), so the source files are untouched.

All five photos are from Unsplash and free to use under the
[Unsplash License](https://unsplash.com/license).

| File | Where it is used | Photographer | Source |
| --- | --- | --- | --- |
| `lagos-laptop.webp` (1200×1800) | Hero, left polaroid, "Lagos · paid 09:03" | Ninthgrid | https://unsplash.com/photos/D8Xxi_I77w4 |
| `couch-laptop.webp` (1800×1200) | Hero, right polaroid, "Nairobi · run approved" | Iwaria Inc. | https://unsplash.com/photos/M7ALc3UuX_g |
| `team-laptops.webp` (1800×1200) | Final call to action, dark halftone, left half | victor dasilva | https://unsplash.com/photos/kz1OJOzjEGg |
| `johannesburg-desk.webp` (1200×1800) | Held in `public/photos/` for the next pass; not placed yet | Sweet Life | https://unsplash.com/photos/ScanyB_RFAs |
| `boardroom-macbook.webp` (1800×1202) | Held in `public/photos/` for the next pass; not placed yet | Christina @ wocintechchat.com | https://unsplash.com/photos/KAULAzQwxzE |

Alt text is written per placement in the component that uses the photo
(`components/landing/Hero.tsx`, `components/landing/FinalCta.tsx`).

## Logos and icons

- Vendor marks in the "Built with" marquee (Circle, OpenZeppelin, Google,
  Resend, Render, Vercel) come from the `simple-icons` npm package
  (CC0). Stellar and USDC are our own SVGs in `public/logos/`. Soroban
  and Didit have no mark in Simple Icons and are set as text.
- UI icons are Lucide (`lucide-react`), the one icon set on the page.

## Type

Self-hosted through `next/font/google` (Open Font License):
Playfair Display 500 regular and italic (display), Archivo 300/400/500/600
(text), JetBrains Mono 400 (labels).
