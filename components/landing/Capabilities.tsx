import { Container, Heading, Label, Lead } from "./Section";
import Reveal from "./Reveal";

/**
 * Everything in the box, one line each, under thin rules. This is the
 * capability list the November feature grid carried, reset in the new
 * language: a mono number, a title, one sentence, and a "Coming soon" tag
 * on the three things that are not built yet.
 */
type Capability = {
  title: string;
  body: string;
  /** Not shipped yet. */
  soon?: boolean;
};

const CAPABILITIES: Capability[] = [
  {
    title: "USDC treasury",
    body: "Fund once in digital dollars. Pay everyone from one balance.",
  },
  {
    title: "Payroll runs",
    body: "Pay the whole team in one batch, on your schedule.",
  },
  {
    title: "Scheduled drafts",
    body: "Weekly, twice-monthly or custom runs, drafted for you.",
  },
  {
    title: "Invoices and milestones",
    body: "A contractor submits an invoice or marks a milestone done. You approve, and only then does it pay.",
    soon: true,
  },
  {
    title: "Team and approvals",
    body: "Roles for owners, admins and members. Nothing settles unapproved.",
  },
  {
    title: "Pay any address",
    body: "Send to any Stellar wallet. No account needed on their side.",
  },
  {
    title: "Identity checks",
    body: "KYB for the business, KYC for contractors, tiered to volume. Built in, not bolted on.",
  },
  {
    title: "Spending rules",
    body: "Budgets and monthly caps you set. The agent cannot propose past them.",
  },
  {
    title: "Contractor portal",
    body: "Contractors see every payment and withdraw when they like.",
  },
  {
    title: "Instant settlement",
    body: "Paid in seconds on Stellar, for a fraction of a cent.",
  },
  {
    title: "Payroll agent",
    body: "It prepares the run. You approve the outcome.",
    soon: true,
  },
  {
    title: "Private salaries",
    body: "Pay amounts stay off the public ledger.",
    soon: true,
  },
];

export default function Capabilities() {
  return (
    <section id="capabilities" className="bg-canvas py-section">
      <Container>
        <Reveal className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <Label>What you get</Label>
            <Heading className="mt-5 max-w-[14ch]">
              One payroll. Everything it needs.
            </Heading>
          </div>
          <Lead className="max-w-[40ch] lg:justify-self-end">
            Treasury, runs, invoices, approvals and identity checks in one
            place, with your sign-off built into every step.
          </Lead>
        </Reveal>

        <ul className="mt-12 grid border-t border-line sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
          {CAPABILITIES.map((c, i) => (
            <Reveal
              as="li"
              key={c.title}
              delay={(i % 3) * 0.06}
              className="grid grid-cols-[40px_1fr] gap-3 border-b border-line py-6 lg:py-7"
            >
              <span className="pt-[3px] font-mono text-[12px] tracking-[0.14em] text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[17px] font-medium tracking-[-0.01em] text-ink">
                    {c.title}
                  </h3>
                  {c.soon && (
                    <span className="rounded-full bg-mint-soft px-2 py-0.5 text-[11px] font-medium text-accent">
                      Coming soon
                    </span>
                  )}
                </div>
                <p className="mt-1.5 max-w-[34ch] text-[15px] leading-[1.5] text-muted">
                  {c.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
