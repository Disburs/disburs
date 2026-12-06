"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  siCircle,
  siGoogle,
  siOpenzeppelin,
  siRender,
  siResend,
  siVercel,
} from "simple-icons";
import { Container, Label } from "./Section";
import { gsap, MEDIA, useGSAP } from "@/lib/motion";

/**
 * "Built with": the rails and vendors under Disburs, as monochrome pills in
 * a slow linear marquee that slows to a quarter speed on hover. Reduced
 * motion shows the pills wrapped and still.
 */
type Item =
  | { kind: "svg"; label: string; src: string }
  | { kind: "si"; label: string; path: string }
  | { kind: "text"; label: string };

const ITEMS: Item[] = [
  { kind: "svg", label: "Stellar", src: "/logos/stellar.svg" },
  { kind: "svg", label: "USDC", src: "/logos/usdc.svg" },
  { kind: "si", label: "Circle", path: siCircle.path },
  { kind: "text", label: "Soroban" },
  { kind: "si", label: "OpenZeppelin", path: siOpenzeppelin.path },
  { kind: "text", label: "Didit" },
  { kind: "si", label: "Google", path: siGoogle.path },
  { kind: "si", label: "Resend", path: siResend.path },
  { kind: "si", label: "Render", path: siRender.path },
  { kind: "si", label: "Vercel", path: siVercel.path },
];

function Mark({ item }: { item: Item }) {
  return (
    <li className="flex h-16 shrink-0 items-center gap-3 rounded-full border border-line bg-subtle px-6 text-[15px] font-medium text-ink">
      {item.kind === "svg" && (
        <Image
          src={item.src}
          alt=""
          width={22}
          height={22}
          className="h-[22px] w-[22px] grayscale"
        />
      )}
      {item.kind === "si" && (
        <svg viewBox="0 0 24 24" className="h-[20px] w-[20px]" aria-hidden>
          <path d={item.path} fill="currentColor" />
        </svg>
      )}
      {item.kind === "text" && (
        <span className="font-display text-[20px] font-medium leading-none tracking-[-0.02em]">
          {item.label.slice(0, 1)}
        </span>
      )}
      <span>{item.label}</span>
    </li>
  );
}

export default function LogoMarquee() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const track = ref.current?.querySelector<HTMLElement>("[data-track]");
      const wrap = ref.current;
      if (!track || !wrap) return;
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motion, () => {
        const tween = gsap.to(track, {
          xPercent: -50,
          duration: 40,
          ease: "none",
          repeat: -1,
        });
        const slow = () => gsap.to(tween, { timeScale: 0.25, duration: 0.6 });
        const fast = () => gsap.to(tween, { timeScale: 1, duration: 0.6 });
        wrap.addEventListener("mouseenter", slow);
        wrap.addEventListener("mouseleave", fast);
        return () => {
          wrap.removeEventListener("mouseenter", slow);
          wrap.removeEventListener("mouseleave", fast);
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section aria-label="Built with" className="bg-canvas pb-section">
      <Container>
        <Label>Built with</Label>
      </Container>
      <div
        ref={ref}
        className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:[mask-image:none]"
      >
        <ul
          data-track
          className="flex w-max gap-3 motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:px-4 md:motion-reduce:px-8"
        >
          {ITEMS.map((it) => (
            <Mark key={it.label} item={it} />
          ))}
          <span className="contents motion-reduce:hidden" aria-hidden>
            {ITEMS.map((it) => (
              <Mark key={`${it.label}-2`} item={it} />
            ))}
          </span>
        </ul>
      </div>
    </section>
  );
}
