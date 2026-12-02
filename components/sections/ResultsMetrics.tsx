"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "@phosphor-icons/react";

/* The measured results, shown as three different live charts so each one explains itself:
   1. A needle gauge on Lighthouse's own bands (Poor under 50, Needs work 50 to 89, Good 90 and over). The needle swings to the
      studio site's score, then to the personal site's, and back.
   2. A speed line, with Google's "good" limit for the main content (2.5 seconds) marked, and a marker that runs out to 0.8s.
   3. Three checks that fill to 100 one after another.
   Every figure is a real Lighthouse result from one run on 21 October 2026. Under reduced motion it shows the final state. */

const SITES = [
  { label: "Studio site", v: 99 },
  { label: "Personal site", v: 97 },
];

function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, on] as const;
}

function useCount(target: number, ms = 1300, decimals = 0) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(target);
      return;
    }
    let raf = 0;
    const from = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      const e = 1 - Math.pow(1 - k, 3);
      setN(from + (target - from) * e);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return decimals ? n.toFixed(decimals) : Math.round(n);
}

function Gauge({ active }: { active: boolean }) {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  useEffect(() => {
    if (!active) {
      setScore(0);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setScore(SITES[0].v);
      return;
    }
    setScore(SITES[i].v);
    const t = setTimeout(() => setI((x) => (x + 1) % SITES.length), 3600);
    return () => clearTimeout(t);
  }, [active, i]);
  const shown = SITES[i];
  const angle = -90 + score * 1.8;
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 200 118" className="w-full max-w-[17rem]" role="img" aria-label={`Lighthouse performance score ${shown.v} out of 100 for the ${shown.label.toLowerCase()}, in the Good band.`}>
        {/* bands, drawn on one half circle with pathLength 100 */}
        <path d="M20 100 A80 80 0 0 1 180 100" pathLength={100} fill="none" stroke="#9b111e" strokeWidth="14" strokeDasharray="49.5 100.5" />
        <path d="M20 100 A80 80 0 0 1 180 100" pathLength={100} fill="none" stroke="#e6c27a" strokeWidth="14" strokeDasharray="40 110" strokeDashoffset="-50" />
        <path d="M20 100 A80 80 0 0 1 180 100" pathLength={100} fill="none" stroke="#1e8f55" strokeWidth="14" strokeDasharray="10 120" strokeDashoffset="-90" />
        {/* needle */}
        <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: "100px 100px", transition: "transform 1.5s cubic-bezier(0.22,1,0.36,1)" }}>
          <path d="M100 100 L100 30" stroke="#17233b" strokeWidth="3" strokeLinecap="round" />
          <path d="M96 100 L100 24 L104 100Z" fill="#17233b" />
        </g>
        <circle cx="100" cy="100" r="8" fill="#17233b" />
        <circle cx="100" cy="100" r="3" fill="#f5efe3" />
        <text x="20" y="116" textAnchor="middle" className="fill-ink/55 font-mono text-[7px]">0</text>
        <text x="180" y="116" textAnchor="middle" className="fill-ink/55 font-mono text-[7px]">100</text>
      </svg>
      <p className="display -mt-6 text-6xl tabular-nums text-[#17233b]">{useCount(score ? shown.v : 0, 1400)}</p>
      <p className="mt-1 text-[0.9375rem] font-medium text-[#17233b]">Performance score</p>
      <p className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-ink/55">{shown.label} · Good is 90 and over</p>
      <div className="mt-3 flex gap-4 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-ink/60">
        <span className="inline-flex items-center gap-1.5"><i className="size-2 rounded-full bg-accent" />Poor</span>
        <span className="inline-flex items-center gap-1.5"><i className="size-2 rounded-full bg-[#e6c27a]" />Needs work</span>
        <span className="inline-flex items-center gap-1.5"><i className="size-2 rounded-full bg-[#1e8f55]" />Good</span>
      </div>
    </div>
  );
}

function Speed({ active }: { active: boolean }) {
  const secs = useCount(active ? 0.8 : 0, 1500, 1);
  const pos = active ? 0.8 / 4 : 0;
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <p className="text-[0.9375rem] font-medium text-[#17233b]">Main content on screen</p>
        <p className="display text-4xl tabular-nums text-[#1e8f55]">{active ? secs : "0.0"}s</p>
      </div>
      <div className="relative mt-5 h-3 overflow-visible rounded-full">
        <span className="absolute inset-y-0 left-0 w-[62.5%] rounded-l-full bg-[#1e8f55]/18" />
        <span className="absolute inset-y-0 right-0 w-[37.5%] rounded-r-full bg-accent/20" />
        {/* the run */}
        <span className="absolute inset-y-0 left-0 rounded-full bg-[#1e8f55]" style={{ width: `${pos * 100}%`, transition: "width 1.5s cubic-bezier(0.22,1,0.36,1)" }} />
        <span className="absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-[#1e8f55] bg-[#f5efe3] shadow" style={{ left: `${pos * 100}%`, transition: "left 1.5s cubic-bezier(0.22,1,0.36,1)" }} />
        {/* Google's good limit */}
        <span className="absolute -top-2 bottom-[-0.5rem] left-[62.5%] w-px bg-[#1e8f55]" />
      </div>
      <div className="relative mt-3 h-8 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-ink/55">
        <span className="absolute left-0">0s</span>
        <span className="absolute left-[62.5%] -translate-x-1/2 whitespace-nowrap text-[#1e8f55]">Good limit 2.5s</span>
        <span className="absolute right-0">4s</span>
      </div>
    </div>
  );
}

const CHECKS = ["Accessibility", "Best practices", "SEO"];

function Checks({ active }: { active: boolean }) {
  return (
    <ul className="grid gap-3">
      {CHECKS.map((c, i) => (
        <li key={c} className="flex items-center gap-3">
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#1e8f55] text-white transition-[transform,opacity] duration-500" style={{ transitionDelay: `${0.5 + i * 0.45}s`, transform: active ? "scale(1)" : "scale(0.4)", opacity: active ? 1 : 0 }}>
            <Check aria-hidden weight="bold" className="size-3.5" />
          </span>
          <span className="w-32 shrink-0 text-[0.9375rem] text-[#17233b]">{c}</span>
          <span className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-[#1e8f55]/15">
            <span className="absolute inset-y-0 left-0 rounded-full bg-[#1e8f55]" style={{ width: active ? "100%" : "0%", transition: `width 1.1s cubic-bezier(0.22,1,0.36,1) ${i * 0.45}s` }} />
          </span>
          <span className="display w-12 text-right text-2xl tabular-nums text-[#1e8f55]">100</span>
        </li>
      ))}
    </ul>
  );
}

export function ResultsMetrics() {
  const [ref, on] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className="grid gap-8">
      <div className="grid items-center gap-8 md:grid-cols-2">
        <Gauge active={on} />
        <div className="grid gap-8">
          <Speed active={on} />
        </div>
      </div>
      <div className="border-t border-[#17233b]/12 pt-6">
        <p className="mb-4 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-ink/55">Personal website · three more checks</p>
        <Checks active={on} />
      </div>
    </div>
  );
}
