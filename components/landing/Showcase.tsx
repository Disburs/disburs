"use client";

import { useRef } from "react";
import { Container, Heading, Label } from "./Section";
import PlatesStack, { PLATE_STEPS } from "./PlatesStack";
import { gsap, MEDIA, useGSAP } from "@/lib/motion";

/**
 * How it works: the pinned storytelling section.
 *
 * Desktop, motion allowed: the section pins for 300vh. A scrubbed timeline
 * lifts the four plates apart (the top plate rises most) and, in the same
 * progress, walks the step list on the left from 01 to 04. The active step
 * is full ink; the rest sit at 35%.
 *
 * Mobile or reduced motion: no pin. The plates are drawn already apart with
 * every label shown, and the steps read as a plain list.
 */
const STEPS = [
  {
    title: "Fund the treasury",
    body: "Send USDC to your organisation's treasury on Stellar. One deposit covers as many runs as you like.",
  },
  {
    title: "The agent drafts the run",
    body: "It reads every contract and invoice, applies the rates, clears the exceptions it can, and prepares the lines for you.",
  },
  {
    title: "You approve",
    body: "Every line, every amount, one screen. Nothing moves until you say so, and every decision is logged in plain English.",
  },
  {
    title: "Everyone is paid",
    body: "Each payment settles on Stellar in about four seconds, reconciles itself, and lands in the contractor's wallet.",
  },
];

export default function Showcase() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      const plates = gsap.utils.toArray<SVGGElement>("[data-plate]", root);
      const labels = gsap.utils.toArray<SVGGElement>("[data-plate-label]", root);
      const steps = gsap.utils.toArray<HTMLElement>("[data-step]", root);
      const lift = [0, -70, -140, -210]; // final y per plate, bottom to top

      mm.add(`${MEDIA.motion} and ${MEDIA.desktop}`, () => {
        gsap.set(steps, { opacity: 0.35 });
        gsap.set(steps[0], { opacity: 1 });
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "+=300%",
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
          },
        });
        // Each quarter: the plates above the current one lift together by
        // 70px (so the top plate ends 210px up), that plate's label appears,
        // and the matching step lights up.
        plates.forEach((_, i) => {
          const at = i;
          if (i > 0) {
            tl.to(
              plates.slice(i),
              { y: "-=70", duration: 1, ease: "power2.inOut" },
              at,
            );
            tl.to(steps[i - 1], { opacity: 0.35, duration: 0.3 }, at);
            tl.to(steps[i], { opacity: 1, duration: 0.3 }, at);
          }
          tl.to(labels[i], { opacity: 1, duration: 0.4 }, at + 0.3);
        });
        // A beat at the end so the final state holds before unpinning.
        tl.to({}, { duration: 0.5 });
      });

      mm.add(`${MEDIA.reduced}, ${MEDIA.mobile}`, () => {
        plates.forEach((p, i) => gsap.set(p, { y: lift[i] * 0.7 }));
        gsap.set(labels, { opacity: 1 });
        gsap.set(steps, { opacity: 1 });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="how-it-works"
      className="bg-subtle"
      aria-label="How it works"
    >
      <div className="flex min-h-screen items-center py-section lg:py-0">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-8">
          <div>
            <Label>How it works</Label>
            <Heading className="mt-5 max-w-[14ch]">
              Four steps. One approval.
            </Heading>
            <ol className="mt-10 space-y-7">
              {STEPS.map((s, i) => (
                <li key={s.title} data-step className="grid grid-cols-[48px_1fr] gap-4">
                  <span className="pt-1 font-mono text-[13px] tracking-[0.14em] text-accent">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-[26px] font-medium leading-[1.1] tracking-[-0.02em] text-ink md:text-[30px]">
                      {s.title}
                    </h3>
                    <p className="mt-2 max-w-[42ch] text-[16px] leading-[1.55] text-muted">
                      {s.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative mx-auto w-full max-w-[720px]">
            <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle,#0E1A14_0.8px,transparent_1.3px)] [background-size:22px_22px]" aria-hidden />
            <PlatesStack className="relative w-full" />
            <span className="sr-only">
              {PLATE_STEPS.map((s) => `${s.key}: ${s.note}`).join(". ")}
            </span>
          </div>
        </Container>
      </div>
    </section>
  );
}
