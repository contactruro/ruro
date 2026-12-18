"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@phosphor-icons/react";

/* Project cards in a row that scrolls sideways: three show at once on a desktop, the rest are a swipe, a scroll or an arrow
   away. Each card's round notch holds the link to the live site. */
export type WorkItem = { slug: string; name: string; kind: string; domain: string; url: string; image: string; imageAlt: string; text: string; role?: string };

export function WorkScroller({ items }: { items: WorkItem[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { el.removeEventListener("scroll", update); removeEventListener("resize", update); };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = (card ? card.getBoundingClientRect().width : el.clientWidth) + 24;
    el.scrollBy({ left: dir * step, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <div className="lpw-rail">
      <div className="lpw-ctrl">
        <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label="Previous projects"><ArrowLeft weight="bold" className="size-5" /></button>
        <button type="button" onClick={() => go(1)} disabled={edge.end} aria-label="Next projects"><ArrowRight weight="bold" className="size-5" /></button>
      </div>
      <ul ref={track} className="lpw-track" tabIndex={0} aria-label="Our projects, scroll sideways">
        {items.map((b) => (
          <li key={b.slug} className="lpw-card">
            <div className="lpw-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={b.image} alt={b.imageAlt} width={1200} height={900} loading="lazy" draggable={false} />
              <span className="lpw-pill">{b.kind}</span>
              <a href={b.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${b.domain} (opens in a new tab)`} className="lpw-go">
                <ArrowUpRight aria-hidden weight="bold" className="size-5" />
              </a>
            </div>
            <h3 className="lp-display">{b.name}</h3>
            <p>{b.text}</p>
            <p className="lpw-tags">
              <span>{b.domain}</span>
              {b.role && <span>{b.role}</span>}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
