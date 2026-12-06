"use client";

import { useRef } from "react";
import { gsap, MEDIA, useGSAP } from "@/lib/motion";

/**
 * A number that counts up from 0 when it scrolls into view, once. Renders the
 * final value on the server so the page reads correctly without JS, and the
 * tween only runs where motion is allowed.
 */
export default function Counter({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  className = "",
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const format = (n: number) =>
    `${prefix}${n.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}${suffix}`;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motion, () => {
        const state = { n: 0 };
        gsap.to(state, {
          n: value,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onUpdate: () => {
            el.textContent = format(state.n);
          },
        });
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [value, decimals, prefix, suffix] },
  );

  return (
    <span ref={ref} className={`tabular ${className}`}>
      {format(value)}
    </span>
  );
}
