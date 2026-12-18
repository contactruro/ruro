"use client";

import { useEffect, useRef } from "react";

/* The tagline moment: every word starts muted and turns to full ink, one at a time, as it crosses a line
   about two thirds of the way down the screen. One IntersectionObserver watches all the words; there is no scroll listener. */
export function WordReveal({ text, className = "" }: { text: string; className?: string }) {
  const root = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const words = Array.from(root.current?.querySelectorAll<HTMLElement>("[data-w]") ?? []);
    if (!words.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((w) => w.setAttribute("data-on", ""));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const above = e.boundingClientRect.top < window.innerHeight * 0.66;
          if (e.isIntersecting || above) {
            e.target.setAttribute("data-on", "");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -34% 0px", threshold: 0 },
    );
    words.forEach((w) => io.observe(w));
    return () => io.disconnect();
  }, []);

  return (
    <p ref={root} className={className}>
      {text.split(" ").map((word, i) => (
        <span
          key={i}
          data-w
          className="inline-block text-ink/30 transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] data-[on]:text-ink"
        >
          {word}
          {" "}
        </span>
      ))}
    </p>
  );
}
