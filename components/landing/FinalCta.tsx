import { Container, Em, Heading, Label } from "./Section";
import LinkButton from "./Button";
import Halftone from "./Halftone";
import Magnetic from "@/components/motion/Magnetic";
import Reveal from "./Reveal";

/**
 * Final call to action: a dark panel, a halftone photo on the left with
 * parallax, and a ruled three-step list on the right. The one memorable
 * moment is the mint button that follows the pointer.
 */
const STEPS: [string, string][] = [
  ["Join the waitlist", "Tell us your team size and where they are paid."],
  ["Fund a treasury", "USDC in, on Stellar. The first 20 teams get three months free."],
  ["Approve your first run", "The agent drafts it; you sign off; everyone is paid."],
];

export default function FinalCta() {
  return (
    <section aria-label="Get started" className="bg-canvas pb-section">
      <Container>
        <Reveal>
          <div className="on-dark grid overflow-hidden rounded-[28px] bg-ink-deep md:rounded-tile lg:grid-cols-[0.8fr_1.2fr]">
            <Halftone
              src="/photos/team-laptops.webp"
              alt="A room of people working on laptops at long shared tables"
              width={1800}
              height={1200}
              sizes="(min-width: 1024px) 40vw, 100vw"
              tint="#1F4A33"
              coarse
              parallax
              className="halftone--dark aspect-[4/3] lg:aspect-auto lg:min-h-[520px]"
            />
            <div className="p-8 md:p-12 lg:p-16">
              <Label tone="dark">Your first run</Label>
              <Heading tone="dark" className="mt-5 max-w-[14ch]">
                Three steps from <Em>here</Em> to payday.
              </Heading>
              <ol className="mt-10 border-t border-white/15">
                {STEPS.map(([t, d], i) => (
                  <li
                    key={t}
                    className="grid gap-1 border-b border-white/15 py-5 md:grid-cols-[56px_200px_1fr] md:gap-6"
                  >
                    <span className="font-mono text-[13px] tracking-[0.14em] text-mint">
                      0{i + 1}
                    </span>
                    <span className="text-[17px] font-medium text-white">{t}</span>
                    <span className="text-[15px] leading-[1.5] text-white/60">
                      {d}
                    </span>
                  </li>
                ))}
              </ol>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Magnetic pull={14}>
                  <LinkButton href="#waitlist" variant="mint" size="lg">
                    Join the waitlist
                  </LinkButton>
                </Magnetic>
                <LinkButton
                  href="mailto:hello@disburs.xyz"
                  variant="outline-dark"
                  size="lg"
                >
                  Talk to us
                </LinkButton>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
