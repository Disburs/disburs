"use client";

import Image from "next/image";
import { useRef } from "react";
import { Container } from "./Section";
import { Logo } from "./Nav";
import { gsap, MEDIA, useGSAP } from "@/lib/motion";

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Privacy", href: "#privacy" },
      { label: "Security", href: "#security" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "API", href: "/developers" },
      { label: "Docs", href: "/developers#docs" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Contact", href: "mailto:hello@disburs.xyz" },
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

/**
 * Footer with the large wordmark. The wordmark is drawn in the hairline
 * colour at up to 280px and drifts 6% to the left as the footer scrolls in.
 */
export default function Footer() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const word = ref.current?.querySelector("[data-ghost]");
      if (!word) return;
      const mm = gsap.matchMedia();
      mm.add(`${MEDIA.motion} and ${MEDIA.desktop}`, () => {
        gsap.fromTo(
          word,
          { xPercent: 4 },
          {
            xPercent: -2,
            ease: "none",
            scrollTrigger: {
              trigger: word,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <footer ref={ref} className="overflow-hidden border-t border-line bg-canvas pb-10 pt-16 md:pt-20">
      <Container>
        <div className="grid gap-12 md:grid-cols-[1fr_auto] md:gap-20">
          <div>
            <Logo />
            <p className="mt-5 max-w-[34ch] text-[15px] leading-[1.55] text-muted">
              Stablecoin payroll on Stellar for teams that treat pay as private.
              Custodial service in private beta; not a bank.
            </p>
            <div className="mt-6 flex items-center gap-5 text-[14px] text-muted">
              <span className="flex items-center gap-1.5">
                <Image src="/logos/usdc.svg" alt="" width={18} height={18} className="h-[18px] w-[18px]" />
                USDC
              </span>
              <span className="flex items-center gap-1.5">
                <Image src="/logos/stellar.svg" alt="" width={18} height={18} className="h-[18px] w-[18px]" />
                Stellar
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:gap-14">
            {COLUMNS.map((c) => (
              <div key={c.title}>
                <h3 className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted">
                  {c.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="text-[15.5px] text-ink transition-opacity hover:opacity-[0.7]"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Container>

      <div
        data-ghost
        aria-hidden
        className="mt-16 select-none whitespace-nowrap px-4 font-display text-[clamp(96px,19vw,300px)] font-medium leading-[0.85] tracking-[-0.05em] text-line before:content-['Disburs'] after:text-mint-soft after:content-['.'] md:mt-20 md:px-8"
      />

      <Container>
        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-[13.5px] text-muted md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Disburs. All rights reserved.</span>
          <span className="max-w-[60ch]">
            Official: disburs.xyz and hello@disburs.xyz. We never message you
            first or ask for a key.
          </span>
        </div>
      </Container>
    </footer>
  );
}
