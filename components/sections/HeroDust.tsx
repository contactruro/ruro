"use client";

import { useEffect, useRef } from "react";

/* Slow gold dust drifting up through the hero, drawn on one canvas. Stops under reduced motion and when the hero is off screen. */
export function HeroDust({ color = "255,226,150", rise = 1 }: { color?: string; rise?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let w = 0;
    let h = 0;
    let raf = 0;
    let on = true;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const fit = () => {
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    fit();
    const p = Array.from({ length: 70 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.8,
      v: 0.02 + Math.random() * 0.06,
      a: 0.2 + Math.random() * 0.6,
      s: Math.random() * 6,
    }));
    const tick = (t: number) => {
      if (on) {
        ctx.clearRect(0, 0, w, h);
        for (const q of p) {
          q.y -= q.v * 0.0035 * rise;
          if (q.y < -0.02) {
            q.y = 1.02;
            q.x = Math.random();
          }
          const tw = 0.55 + 0.45 * Math.sin(t / 700 + q.s);
          const x = (q.x + Math.sin(t / 4000 + q.s) * 0.012) * w;
          const y = q.y * h;
          const g = ctx.createRadialGradient(x, y, 0, x, y, q.r * 4);
          g.addColorStop(0, `rgba(${color},${q.a * tw})`);
          g.addColorStop(1, `rgba(${color},0)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, y, q.r * 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
    });
    io.observe(c);
    window.addEventListener("resize", fit);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 z-[5] size-full" />;
}
