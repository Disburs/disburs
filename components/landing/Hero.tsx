"use client";

import { useRef } from "react";
import { Container, Em, Heading, Lead } from "./Section";
import LinkButton from "./Button";
import Halftone from "./Halftone";
import Magnetic from "@/components/motion/Magnetic";
import { Avatar, TEAM, Verified } from "./mock";
import { EASE_HERO, gsap, MEDIA, SplitText, useGSAP } from "@/lib/motion";

/**
 * Hero. Copy left, two halftone polaroids right with a settled "paid" chip.
 *
 * Intro timeline (motion allowed), 1.5s in total:
 *   0.00  headline lines mask up, 0.9s, 0.08s stagger   (expo.out)
 *   0.30  visual clips in from the top and settles from 1.04 → 1, 1.0s
 *   0.35  lead rises 24px, 0.8s
 *   0.50  CTAs rise 16px, 0.7s, 0.06s stagger
 *   0.80  chips rise 20px, 0.6s, 0.1s stagger
 * Reduced motion: a 0.3s fade of everything but the headline.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MEDIA.motion, () => {
        const tl = gsap.timeline({ defaults: { ease: EASE_HERO } });
        // autoSplit: if the display font lands after hydration, the lines
        // are re-split on the real metrics and the reveal re-runs.
        const split = SplitText.create("[data-hero-title]", {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 0.9,
              stagger: 0.08,
              ease: EASE_HERO,
            }),
        });
        tl.from(
            "[data-hero-visual]",
            {
              clipPath: "inset(14% 0 0 0)",
              scale: 1.04,
              opacity: 0,
              duration: 1,
              clearProps: "clipPath",
            },
            0.3,
          )
          .from("[data-hero-lead]", { y: 24, opacity: 0, duration: 0.8 }, 0.35)
          // fromTo, not from: the buttons carry a CSS transition on opacity
          // and transform, and from() would read its end values mid-transition.
          .fromTo(
            "[data-hero-cta] > *",
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.06 },
            0.5,
          )
          .from(
            "[data-hero-chip]",
            { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 },
            0.8,
          );
        return () => split.revert();
      });

      mm.add(MEDIA.reduced, () => {
        gsap.from("[data-hero-lead], [data-hero-cta], [data-hero-visual]", {
          opacity: 0,
          duration: 0.3,
        });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  const paid = TEAM[0];

  return (
    <section
      ref={ref}
      id="hero"
      className="sheet bg-canvas pb-section pt-[136px] md:pt-[168px]"
    >
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="max-w-[640px]">
            <Heading as="h1" size="hero" data-hero-title>
              Stablecoin payroll for{" "}
              <span className="whitespace-nowrap">
                <Em>privacy-first</Em>
              </span>{" "}
              teams.
            </Heading>
            <Lead className="mt-7 max-w-[42ch]" data-hero-lead>
              Built for teams that treat pay as private. Fund a treasury in
              USDC, approve the run the agent prepares, and every contractor is
              paid in seconds. The amounts stay yours.
            </Lead>
            <div
              className="mt-9 flex flex-wrap items-center gap-3"
              data-hero-cta
            >
              <Magnetic>
                <LinkButton href="#waitlist" variant="mint" size="lg">
                  Join the waitlist
                </LinkButton>
              </Magnetic>
              <LinkButton href="#how-it-works" variant="outline" size="lg">
                See how it works
              </LinkButton>
            </div>
          </div>

          {/* The visual: two polaroids and a chip. */}
          <div
            className="relative mx-auto aspect-[5/4] w-full max-w-[560px]"
            data-hero-visual
          >
            <figure className="absolute left-0 top-0 w-[58%] -rotate-3 rounded-img bg-canvas p-2.5 shadow-float">
              <Halftone
                src="/photos/lagos-laptop.webp"
                alt="A woman in a coral blazer holds a laptop and reads the screen, in an office in Lagos"
                width={1200}
                height={1800}
                sizes="(min-width: 1024px) 320px, 58vw"
                tint="#D9F3E3"
                priority
                className="aspect-[4/5] rounded-[10px]"
              />
              <figcaption className="px-1 pb-0.5 pt-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                Lagos · paid 09:03
              </figcaption>
            </figure>
            <figure className="absolute bottom-0 right-0 w-[62%] rotate-2 rounded-img bg-canvas p-2.5 shadow-float">
              <Halftone
                src="/photos/couch-laptop.webp"
                alt="Three colleagues on a sofa look at one laptop and talk through what is on it"
                width={1800}
                height={1200}
                sizes="(min-width: 1024px) 350px, 62vw"
                tint="#FBF0D9"
                coarse
                priority
                className="aspect-[3/2] rounded-[10px]"
              />
              <figcaption className="px-1 pb-0.5 pt-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                Nairobi · run approved
              </figcaption>
            </figure>
            <div
              className="absolute left-[38%] top-[30%] flex items-center gap-2.5 rounded-full border border-line bg-canvas py-1.5 pl-1.5 pr-3 shadow-float"
              data-hero-chip
            >
              <Avatar m={paid} size={28} />
              <span className="text-[13px] text-ink">{paid.name}</span>
              <Verified label="Paid · 4s" />
            </div>
            <div
              className="absolute bottom-[26%] left-[4%] rounded-full bg-ink-deep px-3.5 py-2 font-mono text-[12px] text-mint shadow-float"
              data-hero-chip
            >
              ••••••.•• USDC
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
