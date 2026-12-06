"use client";

/**
 * One place that registers GSAP and its plugins, so every section imports the
 * same instance. Import from here, never from "gsap" directly.
 *
 * Easing rule: power3.out for reveals, expo.out for the hero, linear only for
 * the marquee. Reveals run 0.6–1.2s. Only transform, opacity and clip-path
 * are animated.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

export const EASE = "power3.out";
export const EASE_HERO = "expo.out";

/** gsap.matchMedia() conditions shared by every section. */
export const MEDIA = {
  motion: "(prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
  desktop: "(min-width: 1024px)",
  mobile: "(max-width: 1023px)",
} as const;

export { gsap, ScrollTrigger, SplitText, useGSAP };
