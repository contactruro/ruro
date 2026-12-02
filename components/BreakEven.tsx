"use client";

import { useId, useState } from "react";

/* A break-even sketch with the visitor's own numbers. It does not predict anything about any site: it only does arithmetic on
   the figures typed in (what the site costs, what a new customer is worth, and how often a visit becomes an enquiry and an
   enquiry becomes a customer), so a business can see what a website has to do to pay for itself. */

type Field = { id: string; label: string; hint: string; value: number; set: (n: number) => void; prefix?: string; suffix?: string; step?: number };

const clamp = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);
const fmt = (n: number, d = 0) => n.toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d });

export function BreakEven() {
  const uid = useId();
  const [cost, setCost] = useState(2500);
  const [value, setValue] = useState(1500);
  const [close, setClose] = useState(20);
  const [enq, setEnq] = useState(2);
  const [visits, setVisits] = useState(1000);

  const customers = value > 0 ? Math.ceil(cost / value) : 0;
  const enquiries = close > 0 ? Math.ceil(customers / (close / 100)) : 0;
  const visitors = enq > 0 ? Math.ceil(enquiries / (enq / 100)) : 0;
  const months = visits > 0 ? visitors / visits : 0;
  const ok = cost > 0 && value > 0 && close > 0 && enq > 0 && visits > 0;

  const fields: Field[] = [
    { id: "cost", label: "What the website costs", hint: "One-off, in US dollars", value: cost, set: setCost, prefix: "$", step: 100 },
    { id: "value", label: "What one new customer is worth", hint: "Average, to you", value: value, set: setValue, prefix: "$", step: 50 },
    { id: "close", label: "Enquiries that become customers", hint: "Your own close rate", value: close, set: setClose, suffix: "%", step: 1 },
    { id: "enq", label: "Visitors who make an enquiry", hint: "Of everyone who visits", value: enq, set: setEnq, suffix: "%", step: 0.5 },
    { id: "visits", label: "Visitors a month", hint: "What you expect, or have today", value: visits, set: setVisits, step: 100 },
  ];

  return (
    <div className="grid gap-px overflow-hidden rounded-2xl border border-ink/12 bg-ink/12 lg:grid-cols-12">
      <div className="bg-paper p-6 md:p-10 lg:col-span-7">
        <p className="eyebrow text-accent">Your numbers</p>
        <div className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {fields.map((f) => (
            <label key={f.id} htmlFor={`${uid}-${f.id}`} className="block">
              <span className="block text-[0.9375rem] text-ink">{f.label}</span>
              <span className="mt-0.5 block font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-ink/50">{f.hint}</span>
              <span className="mt-2 flex items-center rounded-lg border border-ink/20 bg-white px-3 focus-within:border-accent focus-within:ring-1 focus-within:ring-accent">
                {f.prefix && <span aria-hidden className="pr-1 text-ink/50">{f.prefix}</span>}
                <input
                  id={`${uid}-${f.id}`}
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step={f.step}
                  value={f.value || ""}
                  onChange={(e) => f.set(clamp(parseFloat(e.target.value)))}
                  className="min-h-12 w-full bg-transparent text-lg tabular-nums outline-none"
                />
                {f.suffix && <span aria-hidden className="pl-1 text-ink/50">{f.suffix}</span>}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="bg-paper-deep/60 p-6 md:p-10 lg:col-span-5" aria-live="polite">
        <p className="eyebrow text-accent">What it has to do to pay for itself</p>
        {ok ? (
          <dl className="mt-6 space-y-6">
            <div>
              <dt className="text-sm text-ink/70">New customers needed</dt>
              <dd className="display text-5xl tabular-nums">{fmt(customers)}</dd>
            </div>
            <div>
              <dt className="text-sm text-ink/70">Enquiries needed to find them</dt>
              <dd className="display text-5xl tabular-nums">{fmt(enquiries)}</dd>
            </div>
            <div>
              <dt className="text-sm text-ink/70">Visitors needed, and how long that takes</dt>
              <dd className="display text-5xl tabular-nums">
                {fmt(visitors)} <span className="text-xl text-ink/60">≈ {fmt(months, months < 10 ? 1 : 0)} {months === 1 ? "month" : "months"}</span>
              </dd>
            </div>
          </dl>
        ) : (
          <p className="mt-6 text-ink/70">Fill in every number to see it.</p>
        )}
        <p className="mt-8 border-t border-ink/12 pt-5 text-sm leading-relaxed text-ink/65">
          This is arithmetic on the numbers you typed, not a promise or a forecast. Your own close rate and the share of visitors who enquire
          are the two figures that matter most, and a good website’s job is to raise both.
        </p>
      </div>
    </div>
  );
}
