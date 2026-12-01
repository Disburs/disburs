import { Check, Lock } from "lucide-react";
import { Container, Heading } from "./Section";
import LinkButton from "./Button";
import Reveal from "./Reveal";
import {
  Avatar,
  Kicker,
  MockButton,
  Panel,
  Pill,
  TEAM,
  Verified,
} from "./mock";
import type { ReactNode } from "react";

/**
 * "Why teams switch": one card per reason. The cards are sticky, so each one
 * scrolls up over the last and the earlier cards peek out above it as a
 * stack of coloured edges. No JS: position: sticky with a growing top offset.
 */

type Card = {
  tag: string;
  title: string;
  body: string;
  chips: string[];
  /** The right-hand panel's background. */
  tone: "mint" | "cream" | "ink" | "paper" | "subtle";
  soon?: boolean;
  art: ReactNode;
};

const TONES: Record<Card["tone"], string> = {
  mint: "bg-mint-soft",
  cream: "bg-cream",
  ink: "bg-ink-deep",
  paper: "bg-paper",
  subtle: "bg-subtle",
};

/* ---- the right-hand visuals, one per card ---- */

function PaidList() {
  return (
    <Panel className="w-full max-w-[380px] bg-canvas p-0">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <span className="text-[14px] font-medium text-ink">March payroll</span>
        <Kicker>Settled</Kicker>
      </div>
      <ul className="divide-y divide-line">
        {TEAM.slice(0, 3).map((m, i) => (
          <li key={m.name} className="flex items-center justify-between gap-3 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <Avatar m={m} size={32} />
              <div>
                <div className="text-[14px] text-ink">{m.name}</div>
                <div className="text-[12px] text-muted">{m.place}</div>
              </div>
            </div>
            <Verified label={`Paid · ${3 + i}s`} />
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function FeeBreakdown() {
  const rows: [string, string][] = [
    ["Payroll run", "$12,840.00"],
    ["Disburs fee · 0.5%", "$64.20"],
    ["Stellar network · 18 payments", "< $0.01"],
  ];
  return (
    <Panel className="w-full max-w-[380px] bg-canvas">
      <Kicker>What this run costs</Kicker>
      <ul className="mt-3 divide-y divide-line">
        {rows.map(([k, v]) => (
          <li key={k} className="flex items-center justify-between py-2.5 text-[14px]">
            <span className="text-muted">{k}</span>
            <span className="tabular text-ink">{v}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center justify-between border-t border-line pt-3 text-[15px] font-medium text-ink">
        <span>Total</span>
        <span className="tabular">$12,904.21</span>
      </div>
    </Panel>
  );
}

function PrivateAmount() {
  return (
    <div className="w-full max-w-[380px] rounded-[16px] border border-white/10 bg-ink-soft p-5 text-white">
      <div className="text-[12.5px] text-white/50">Salary · Kwabena Mensah</div>
      <div className="mt-2 flex items-center gap-3">
        <Lock size={22} className="text-mint" aria-hidden />
        <span className="font-mono text-[30px] tracking-[0.04em]">••••••</span>
        <span className="text-white/50">USDC</span>
      </div>
      <ul className="mt-5 space-y-2 text-[13.5px]">
        {[
          ["Public ledger", "a proof, not a number"],
          ["Your approvers", "see the amount"],
          ["An auditor", "with a view key only"],
        ].map(([who, what]) => (
          <li key={who} className="flex items-center justify-between gap-3">
            <span className="text-white/80">{who}</span>
            <span className="text-white/50">{what}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Reconciled() {
  const lines: [string, string][] = [
    ["Kwabena Mensah", "a3f9…c21e"],
    ["Thabo Nkosi", "7b02…9d4f"],
    ["Wanjiru Kamau", "e51c…0b77"],
  ];
  return (
    <Panel className="w-full max-w-[380px] bg-canvas p-0">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <span className="text-[14px] font-medium text-ink">Reconciliation</span>
        <Pill tone="accent">
          <Check size={12} strokeWidth={3} aria-hidden />
          18/18 matched
        </Pill>
      </div>
      <ul className="divide-y divide-line">
        {lines.map(([n, ref]) => (
          <li key={n} className="flex items-center justify-between gap-3 px-4 py-3 text-[14px]">
            <span className="text-ink">{n}</span>
            <span className="font-mono text-[12.5px] text-muted">{ref}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function AgentRun() {
  const steps = [
    "18 contracts read",
    "Rates applied, 1 FX update",
    "2 exceptions cleared",
    "Run drafted for approval",
  ];
  return (
    <Panel className="w-full max-w-[380px] bg-canvas">
      <div className="flex items-center justify-between">
        <span className="text-[14px] font-medium text-ink">Agent activity</span>
        <Kicker>March run</Kicker>
      </div>
      <ul className="mt-3 space-y-2.5">
        {steps.map((s) => (
          <li key={s} className="flex items-center gap-2.5 text-[14px] text-ink">
            <span className="inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
              <Check size={11} strokeWidth={3} aria-hidden />
            </span>
            {s}
          </li>
        ))}
      </ul>
      <div className="mt-5">
        <MockButton tone="mint">Approve payroll</MockButton>
      </div>
    </Panel>
  );
}

const CARDS: Card[] = [
  {
    tag: "Speed",
    title: "Settlement in seconds, not days",
    body: "Payments settle on Stellar in about four seconds, instead of the three to five business days a bank wire takes. Your contractors know exactly when payday is.",
    chips: ["About 4 seconds", "Stellar", "USDC"],
    tone: "mint",
    art: <PaidList />,
  },
  {
    tag: "Fees",
    title: "A flat fee you can itemise",
    body: "0.5% per payroll run plus Stellar's network fee, which is under a cent per payment. No FX spread hidden in the rate, no per-payment surcharge.",
    chips: ["0.5% per run", "No FX spread", "Under a cent on-chain"],
    tone: "cream",
    art: <FeeBreakdown />,
  },
  {
    tag: "Privacy",
    title: "Salaries stay private",
    body: "Amounts are verified by proof, never written to the public ledger. Employees, competitors and anyone with the address stop seeing what each person earns. When an auditor asks, you share a view key and they see exactly what they need, and nothing else.",
    chips: ["Zero-knowledge proofs", "View keys"],
    tone: "ink",
    soon: true,
    art: <PrivateAmount />,
  },
  {
    tag: "Reconciliation",
    title: "Reconciled automatically",
    body: "Every line is matched to its on-chain reference the moment it settles. Nothing to chase after payday, nothing to reconstruct at audit time.",
    chips: ["Matched on settlement", "Audit-ready"],
    tone: "paper",
    art: <Reconciled />,
  },
  {
    tag: "Agent",
    title: "The agent proposes. You authorize.",
    body: "Contracts read, rates applied, exceptions cleared, every decision logged in plain English. Your only job on payday is a single approval.",
    chips: ["Drafted for you", "One approval"],
    tone: "subtle",
    soon: true,
    art: <AgentRun />,
  },
];

const NAV_CLEARANCE = 96; // px below the fixed nav where the first card rests
const STEP = 18; // px each later card sits lower, so the earlier ones peek out

export default function Advantages() {
  return (
    <section id="why" className="bg-canvas py-24 md:py-36">
      <Container>
        <Reveal className="max-w-[820px]">
          <Heading size="lg">Why teams switch to Disburs.</Heading>
        </Reveal>

        <ul className="mt-12 md:mt-16">
          {CARDS.map((c, i) => (
            <li
              key={c.title}
              className="mb-6 md:mb-8 lg:sticky"
              style={{ top: NAV_CLEARANCE + i * STEP }}
            >
              <article
                className="grid overflow-hidden rounded-[28px] border border-line bg-canvas shadow-[0_-10px_40px_rgba(14,26,20,0.06)] md:rounded-[36px] lg:grid-cols-[1.05fr_0.95fr]"
                aria-label={c.title}
              >
                <div className="p-7 md:p-12 lg:p-14">
                  <Reveal>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center rounded-full border border-line bg-canvas px-3.5 py-1.5 text-[13.5px] font-medium text-ink">
                        {c.tag}
                      </span>
                      {c.soon && (
                        <span className="rounded-full bg-mint-soft px-2.5 py-1 text-[12px] font-medium text-accent">
                          Coming soon
                        </span>
                      )}
                    </div>
                    <h3 className="mt-7 font-display text-[34px] font-semibold leading-[1.05] tracking-[-0.03em] text-ink md:text-[48px] lg:text-[56px]">
                      {c.title}
                    </h3>
                    <p className="mt-6 max-w-[52ch] text-[17px] leading-[1.5] text-muted md:text-[19px]">
                      {c.body}
                    </p>
                    <div className="mt-7 flex flex-wrap gap-2">
                      {c.chips.map((ch) => (
                        <span
                          key={ch}
                          className="rounded-full bg-subtle px-3.5 py-1.5 text-[13.5px] text-ink"
                        >
                          {ch}
                        </span>
                      ))}
                    </div>
                    <div className="mt-9">
                      <LinkButton href="#how-it-works" variant="ink" size="sm">
                        See how it works
                      </LinkButton>
                    </div>
                  </Reveal>
                </div>
                <div
                  className={`flex items-center justify-center p-7 md:p-12 ${TONES[c.tone]}`}
                  aria-hidden
                >
                  {c.art}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
