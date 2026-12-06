import Wordmark from "@/components/Wordmark";
import { Container, Label } from "./Section";
import Dashboard from "./Dashboard";
import Reveal from "./Reveal";

/**
 * The product, on a mint band. The band is a soft mint-to-white gradient with
 * the same dot screen as the photos, so the dashboard reads as sitting on
 * printed paper rather than floating on white.
 */
export default function ProductBand() {
  return (
    <section
      aria-label="The product"
      className="relative overflow-hidden bg-canvas pb-section"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[70%]"
        aria-hidden
      >
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_35%,#C9F5DC_0%,#EAF9F0_50%,transparent_100%)]" />
        <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(circle,rgba(255,255,255,0.9)_0.9px,transparent_1.5px)] [background-size:4px_4px]" />
      </div>
      <Container className="relative pt-16 md:pt-24">
        <Reveal>
          <div className="flex items-center justify-between">
            <Label>The product</Label>
            <span className="hidden font-mono text-[12px] uppercase tracking-[0.14em] text-muted sm:inline">
              Monday, 09:03 · March run ready
            </span>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="mt-6">
          <div className="rounded-[28px] border border-line bg-canvas/80 p-2.5 shadow-float backdrop-blur-sm md:rounded-tile md:p-3.5">
            <div className="flex items-center justify-between px-3 pb-2.5 pt-1 md:px-4">
              <span className="text-[14px] font-medium text-ink">
                Treasury, runs and the agent, in one place
              </span>
              <Wordmark className="text-[14px] font-semibold text-ink" />
            </div>
            <Dashboard />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
