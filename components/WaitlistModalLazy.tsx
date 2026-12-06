"use client";

import dynamic from "next/dynamic";

/**
 * The waitlist modal only opens on a click, so its code (and framer-motion)
 * can arrive after the page has painted. `ssr: false` needs a client module,
 * which is why this lives outside app/layout.tsx.
 */
const WaitlistModal = dynamic(() => import("@/components/WaitlistModal"), {
  ssr: false,
});

export default WaitlistModal;
