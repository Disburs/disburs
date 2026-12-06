"use client";

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { gsap, MEDIA, useGSAP } from "@/lib/motion";

/**
 * A photograph with the halftone treatment from globals.css: desaturated,
 * multiplied over a tint, dotted. `parallax` moves the image by ±8% of its
 * height as it crosses the viewport (scrubbed, desktop, motion only).
 *
 * Every photo on the landing goes through this component so the treatment,
 * sizes and alt text are consistent.
 */
export default function Halftone({
  src,
  alt,
  width,
  height,
  sizes,
  tint = "#D9F3E3",
  coarse = false,
  parallax = false,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  tint?: string;
  coarse?: boolean;
  parallax?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!parallax) return;
      const el = ref.current;
      const img = el?.querySelector("img");
      if (!el || !img) return;
      const mm = gsap.matchMedia();
      mm.add(`${MEDIA.motion} and ${MEDIA.desktop}`, () => {
        gsap.fromTo(
          img,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [parallax] },
  );

  return (
    <div
      ref={ref}
      className={`halftone ${coarse ? "halftone--coarse" : ""} ${className}`}
      style={{ "--halftone-tint": tint } as CSSProperties}
    >
      <Image
        quality={60}
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        className={parallax ? "scale-[1.18]" : undefined}
      />
    </div>
  );
}
