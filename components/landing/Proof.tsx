import { Container, Label } from "./Section";
import Reveal from "./Reveal";
import Counter from "@/components/motion/Counter";

/**
 * Proof numbers under thin rules. Every figure here is one the product
 * already states elsewhere on the site; nothing is a projection.
 */
const FIGURES = [
  {
    value: <Counter value={4} suffix=" s" />,
    label: "To settle a payment",
    note: "Stellar finality, measured on the pilot treasury.",
  },
  {
    value: (
      <span className="tabular">
        &lt;<Counter value={0.01} decimals={2} prefix="$" />
      </span>
    ),
    label: "Network fee per payment",
    note: "Paid in XLM by Disburs. You never hold gas.",
  },
  {
    value: <Counter value={0.5} decimals={1} suffix="%" />,
    label: "Flat fee per run",
    note: "Itemised on every run. No FX spread hidden in the rate.",
  },
  {
    value: <span className="tabular">24/7</span>,
    label: "Runs on your schedule",
    note: "Weekly, semi-monthly, monthly or custom. Weekends included.",
  },
];

export default function Proof() {
  return (
    <section aria-label="Proof" className="bg-canvas py-section">
      <Container>
        <Reveal>
          <Label>By the numbers</Label>
        </Reveal>
        <ul className="mt-8 grid gap-x-8 border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {FIGURES.map((f, i) => (
            <Reveal as="li" key={f.label} delay={i * 0.06} className="border-b border-line py-8 sm:border-b-0 sm:border-r sm:pr-8 last:border-r-0 lg:py-10">
              <p className="font-display text-[48px] font-medium leading-none tracking-[-0.03em] text-ink md:text-[60px]">
                {f.value}
              </p>
              <p className="mt-4 text-[16px] font-medium text-ink">{f.label}</p>
              <p className="mt-1.5 max-w-[26ch] text-[14px] leading-[1.5] text-muted">
                {f.note}
              </p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
