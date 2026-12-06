import { Check, Lock } from "lucide-react";
import {
  Avatar,
  Kicker,
  MockButton,
  Panel,
  Pill,
  TEAM,
  Verified,
} from "./mock";

/** Drawn product moments, shared by the benefit cards and the Why section. */

export function PaidList() {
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

export function FeeBreakdown() {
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

export function PrivateAmount() {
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

export function Reconciled() {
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

export function AgentRun() {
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

