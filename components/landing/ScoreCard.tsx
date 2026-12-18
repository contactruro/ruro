"use client";

import { useEffect, useRef, useState } from "react";

/* A Lighthouse report for one of our sites, drawn from the real figures (run on 18 December 2026).
   The gauges fill once, when the card scrolls into view. */
type Score = { label: string; value: number };

export function ScoreCard({ site, scores, footer }: { site: string; scores: Score[]; footer: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setOn(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`lp-score${on ? " is-on" : ""}`}>
      <p className="lp-score-top"><b>Lighthouse report</b><span>{site}</span></p>
      <ul>
        {scores.map((s, i) => (
          <li key={s.label} style={{ "--i": i } as React.CSSProperties}>
            <svg viewBox="0 0 64 64" aria-hidden>
              <circle className="bg" cx="32" cy="32" r="28" />
              <circle className="fg" cx="32" cy="32" r="28" pathLength={100} style={{ "--v": s.value } as React.CSSProperties} />
            </svg>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </li>
        ))}
      </ul>
      <p className="lp-score-foot">{footer}</p>
    </div>
  );
}
