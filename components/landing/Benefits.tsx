import type { ReactNode } from "react";
import { Container, Heading, Label, Lead } from "./Section";
import Reveal from "./Reveal";
import { AgentRun, PaidList, PrivateAmount } from "./visuals";

/**
 * Three benefits, told with drawn product moments instead of paragraphs.
 * Each is a tinted tile with the visual in it, then a serif title and one
 * sentence. No icons, no numbered circles, no "learn more".
 */
type Benefit = {
  label: string;
  title: string;
  line: string;
  tone: string;
  soon?: boolean;
  art: ReactNode;
};

const BENEFITS: Benefit[] = [
  {
    label: "Privacy",
    title: "Salaries stay private",
    line: "Amounts are verified by proof, not written to the public ledger. An auditor sees them only with a view key.",
    tone: "bg-ink-deep",
    soon: true,
    art: <PrivateAmount />,
  },
  {
    label: "Agent",
    title: "The run prepares itself",
    line: "Contracts read, rates applied, exceptions cleared. Your job on payday is one approval.",
    tone: "bg-mint-soft",
    soon: true,
    art: <AgentRun />,
  },
  {
    label: "Speed",
    title: "Paid in about four seconds",
    line: "USDC settles on Stellar while the bank is still printing the wire form. The network fee is under a cent.",
    tone: "bg-cream",
    art: <PaidList />,
  },
];

export default function Benefits() {
  return (
    <section id="why" className="bg-canvas pb-section">
      <Container>
        <Reveal className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <Label>Why teams switch</Label>
            <Heading className="mt-5 max-w-[16ch]">
              Three things a wire will never do.
            </Heading>
          </div>
          <Lead className="max-w-[40ch] lg:justify-self-end">
            Payroll that is private by default, drafted by an agent, and
            settled before the meeting ends.
          </Lead>
        </Reveal>

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {BENEFITS.map((b, i) => (
            <Reveal key={b.title} as="li" delay={i * 0.08}>
              <article className="group h-full">
                <div
                  className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-card p-7 transition-transform duration-500 ease-out group-hover:-translate-y-1 ${b.tone}`}
                  aria-hidden
                >
                  <div className="absolute inset-0 opacity-50 [background-image:radial-gradient(circle,rgba(255,255,255,0.7)_0.8px,transparent_1.4px)] [background-size:5px_5px]" />
                  <div className="relative w-full max-w-[340px] scale-[0.92] md:scale-100">
                    {b.art}
                  </div>
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <Label>{b.label}</Label>
                  {b.soon && (
                    <span className="rounded-full bg-mint-soft px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-accent">
                      Coming soon
                    </span>
                  )}
                </div>
                <h3 className="mt-3 font-display text-h3 font-medium text-ink">
                  {b.title}
                </h3>
                <p className="mt-3 max-w-[38ch] text-[16px] leading-[1.55] text-muted">
                  {b.line}
                </p>
              </article>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
