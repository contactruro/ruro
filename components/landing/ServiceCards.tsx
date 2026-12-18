"use client";

import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";

/* What is included, set like the home page's "What we do": a sculpture above each service, a roman numeral, gold borders on
   deep blue. Enhanced: a gold spotlight follows the cursor across each card, the sculpture drifts with it, borders draw in
   and the cards arrive in turn. Reduced motion leaves everything still. */

export type ServiceCard = { n: string; head: string; what: string; items: string[]; art: string; href: string };

function Card({ s, i }: { s: ServiceCard; i: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, delay: (i % 4) * 0.12, ease: [0.23, 1, 0.32, 1] }}
      className="lps-card"
    >
      <Link href={s.href} className="lps-link" data-track="cta_click" data-track-label={`Services card: ${s.head}`} aria-label={`${s.head}: see how we work`}>
        <div aria-hidden className="lps-art">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/art/myth/cloud-soft.webp" alt="" loading="lazy" draggable={false} className="lps-cloud cloud-feather" />
          <span className="lps-fig jr-float" style={{ "--fd": `${i * -1.4}s`, "--fa": "6px" } as React.CSSProperties}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/art/myth/${s.art}.webp`} alt="" loading="lazy" draggable={false} />
          </span>
          <b>{s.n}</b>
        </div>
        <div className="lps-body">
          <h3 className="lp-display">{s.head}</h3>
          <p className="lps-what">{s.what}</p>
          <ul>
            {s.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
          <span className="lps-more">
            How we work
            <ArrowRight aria-hidden weight="bold" className="size-4" />
          </span>
        </div>
      </Link>
    </motion.li>
  );
}

export function ServiceCards({ items }: { items: ServiceCard[] }) {
  return (
    <ol className="lps-grid">
      {items.map((s, i) => (
        <Card key={s.head} s={s} i={i} />
      ))}
    </ol>
  );
}
