"use client";

import { motion, useReducedMotion } from "motion/react";
import { Sparkle } from "@phosphor-icons/react";
import { COMMERCIAL_DELIVERABLES, COMMERCIAL_STEPS, PERSONAL_DELIVERABLES, PERSONAL_STEPS, SEARCH_NOTE, type Step } from "@/lib/approach";
import { Button } from "../ui/Button";
import { SkyScene } from "../atelier/Scenes";
import { EASE, Reveal } from "../ui/Reveal";
import { artAlt } from "@/lib/altText";
import { wa } from "@/lib/site";

/* The two ways of working, in full, set the same way as the four-step timeline above them on this page: a hairline track that
   draws itself, numbered nodes, one painted figure on a soft cloud for each step, and the "you receive" chips in the page's
   red. Six steps each, in two rows of three, so every line is read at a size that is comfortable. */

type Art = { src: string; tag: string };

const PERSONAL_ART: Art[] = [
  { src: "/art/myth/cherub.webp", tag: "Listen" },
  { src: "/art/myth/athena.webp", tag: "Discover" },
  { src: "/art/myth/reader.webp", tag: "Story" },
  { src: "/art/myth/laptop.webp", tag: "Design" },
  { src: "/art/myth/statue-suit.webp", tag: "Launch" },
  { src: "/art/myth/gold-sun.webp", tag: "Care" },
];

const COMMERCIAL_ART: Art[] = [
  { src: "/art/myth/scholars-laptop.webp", tag: "Business" },
  { src: "/art/myth/scales.webp", tag: "Journey" },
  { src: "/art/myth/thinker-laptop.webp", tag: "Convert" },
  { src: "/art/myth/phone.webp", tag: "Foundation" },
  { src: "/art/myth/flex.webp", tag: "Measure" },
  { src: "/art/myth/sun-gold2.webp", tag: "Improve" },
];

function Row({ steps, art, offset }: { steps: Step[]; art: Art[]; offset: number }) {
  const reduce = useReducedMotion();
  const inView = { once: true, margin: "0px 0px -15% 0px" } as const;
  return (
    <ol className="relative mt-14 grid gap-y-12 lg:mt-20 lg:grid-cols-3">
      <div aria-hidden className="absolute left-0 right-0 top-[22px] hidden h-px bg-ink/10 lg:block">
        <motion.div initial={reduce ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={inView} transition={{ duration: 1.6, ease: EASE }} className="h-full origin-left bg-accent" />
      </div>
      <div aria-hidden className="absolute bottom-12 left-[21px] top-0 w-px bg-ink/10 lg:hidden" />
      {steps.map((s, k) => {
        const i = offset + k;
        const last = i === 5;
        return (
          <li key={s.n} className="relative pl-16 lg:pl-0 lg:pr-10">
            <motion.div
              initial={reduce ? false : { scale: 0.6, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={inView}
              transition={{ duration: 0.7, delay: reduce ? 0 : 0.2 + k * 0.35, ease: EASE }}
              className={`absolute left-0 top-0 z-[1] flex size-11 items-center justify-center rounded-full border font-mono text-xs tracking-[0.08em] lg:relative ${last ? "border-accent bg-accent text-paper" : "border-accent/40 bg-paper text-accent"}`}
            >
              {s.n}
            </motion.div>
            <Reveal delay={0.12 + k * 0.1} className="lg:mt-8">
              <div aria-hidden className="relative mb-5 flex h-44 items-end justify-center overflow-hidden border border-accent/25 bg-[radial-gradient(ellipse_at_50%_80%,#f1dedc,transparent_70%)] lg:h-52">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/art/myth/cloud-soft.webp" alt={artAlt("/art/myth/cloud-soft.webp")} aria-hidden loading="lazy" draggable={false} className="cloud-feather absolute inset-x-[-12%] bottom-[-10%] w-[124%] opacity-70" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={art[i].src} alt={artAlt(art[i].src)} aria-hidden loading="lazy" draggable={false} className="jr-float relative h-[92%] w-auto max-w-[80%] object-contain object-bottom drop-shadow-[0_14px_14px_rgba(60,20,25,0.3)]" style={{ "--fd": `${i * -1.4}s`, "--fa": "6px" } as React.CSSProperties} />
                <span className="absolute left-2 top-2 bg-accent px-2 py-0.5 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-paper">{art[i].tag}</span>
              </div>
              <h3 className="display text-3xl">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-ink/70">{s.lead}</p>
              <div className="mt-5 border-t border-ink/10 pt-4">
                <p className="eyebrow text-[0.6875rem] text-ink/65">What this covers</p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {s.items.map((it) => (
                    <li key={it} className="rounded-none border border-accent/20 bg-accent-tint px-2.5 py-1 text-xs text-accent-deep">
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}

function Approach({ id, eyebrow, title, intro, steps, art, deliverables, note, ctaLabel, ctaHref, tint }: {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  intro: string;
  steps: Step[];
  art: Art[];
  deliverables: string[];
  note?: string;
  ctaLabel: string;
  ctaHref: string;
  tint: boolean;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative isolate scroll-mt-24 border-t border-ink/10 py-24 text-ink md:py-32 ${tint ? "bg-tone" : "bg-paper"}`}>
      <SkyScene variant={tint ? "j" : "g"} behind />
      <div className="container-ed">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-accent">{eyebrow}</p>
            <h2 id={`${id}-title`} className="display mt-5 text-[clamp(2.3rem,4.4vw,4.25rem)]">
              {title}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <p className="text-lg leading-relaxed text-ink/70">{intro}</p>
          </Reveal>
        </div>

        <Row steps={steps.slice(0, 3)} art={art} offset={0} />
        <Row steps={steps.slice(3)} art={art} offset={3} />

        <Reveal className="mt-16 lg:mt-20">
          <div className="flex flex-col gap-6 rounded-2xl border border-dashed border-accent/35 px-6 py-6 md:px-8">
            <div className="flex items-start gap-4">
              <Sparkle aria-hidden weight="fill" className="mt-1 size-6 shrink-0 text-accent" />
              <div className="min-w-0">
                <p className="font-semibold">What you receive.</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {deliverables.map((d) => (
                    <li key={d} className="rounded-none border border-accent/20 bg-accent-tint px-2.5 py-1 text-xs text-accent-deep">
                      {d}
                    </li>
                  ))}
                </ul>
                {note && <p className="mt-4 max-w-2xl text-sm text-ink/60">{note}</p>}
              </div>
            </div>
            <Button href={ctaHref} size="lg" className="self-start">
              {ctaLabel}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ProcessApproaches() {
  return (
    <>
      <Approach
        id="personal"
        eyebrow="Personal websites"
        title={<>Every person has a different story. <span className="text-accent">Their website should reflect it.</span></>}
        intro="This is not a standard portfolio build. We spend the time to understand you before we design anything, so the site never feels like a template with your name in it."
        steps={PERSONAL_STEPS}
        art={PERSONAL_ART}
        deliverables={PERSONAL_DELIVERABLES}
        ctaLabel="Build Your Personal Website"
        ctaHref={wa.personal}
        tint={false}
      />
      <Approach
        id="commercial"
        eyebrow="Commercial websites"
        title={<>Your website should <span className="text-accent">help your business grow.</span></>}
        intro="A different process from a personal website. It starts with the business, its customers, its offer and its objectives. Visitors should understand what you offer within the first few seconds."
        steps={COMMERCIAL_STEPS}
        art={COMMERCIAL_ART}
        deliverables={COMMERCIAL_DELIVERABLES}
        note={SEARCH_NOTE}
        ctaLabel="Plan Your Business Website"
        ctaHref={wa.business}
        tint
      />
    </>
  );
}
