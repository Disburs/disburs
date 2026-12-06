"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { EASE, gsap, MEDIA, useGSAP } from "@/lib/motion";

/**
 * Reveal into view, once. With motion: a clip-path wipe from below plus a
 * 24px rise, 0.9s power3.out, triggered when the top of the element passes
 * 88% of the viewport. With reduced motion: a plain 0.3s fade. The hidden
 * state is set by GSAP inside the effect, so no-JS clients and the server
 * render see the content as-is.
 *
 * `immediate` plays on mount (the hero uses its own timeline instead).
 */
export default function Reveal({
  children,
  delay = 0,
  className = "",
  as = "div",
  immediate = false,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "span";
  immediate?: boolean;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add(MEDIA.motion, () => {
        gsap.fromTo(
          el,
          { clipPath: "inset(100% 0 0 0)", y: 24, opacity: 0 },
          {
            clipPath: "inset(0% 0 0 0)",
            y: 0,
            opacity: 1,
            duration: 0.9,
            delay,
            ease: EASE,
            clearProps: "clipPath",
            scrollTrigger: immediate
              ? undefined
              : { trigger: el, start: "top 88%", once: true },
          },
        );
      });

      mm.add(MEDIA.reduced, () => {
        gsap.fromTo(
          el,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.3,
            scrollTrigger: immediate
              ? undefined
              : { trigger: el, start: "top 95%", once: true },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [delay, immediate] },
  );

  const Tag = as as ElementType;
  return (
    <Tag ref={ref} className={className || undefined}>
      {children}
    </Tag>
  );
}
