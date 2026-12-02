"use client";

import { useEffect, useRef, useState } from "react";
import { Handshake, ChartLineUp, MagnifyingGlass, Newspaper, SealCheck, UsersThree } from "@phosphor-icons/react";
import { Reveal } from "../ui/Reveal";

/* Why a professional website builds trust, shown as it happens. A profile card of a placeholder person sits in the middle; the
   four kinds of people who check someone (clients, partners, investors, the media) take turns looking them up, and each one
   finds the same thing: one accurate official site. The list on the left lights in step with the picture. These are plain
   statements of what a good personal website lets someone do, not claims about any client's results. Under reduced motion
   nothing cycles. */

const WHO = [
  { w: "Clients", t: "See your work and how you think before the first call.", found: "Work, approach and how to get in touch", Icon: UsersThree },
  { w: "Partners", t: "Confirm who you are and what you have built.", found: "Background, ventures and track record", Icon: Handshake },
  { w: "Investors", t: "Find your ventures, background and story in one place.", found: "The full story, in one place", Icon: ChartLineUp },
  { w: "The media", t: "Get your facts and your own words, from the source.", found: "Facts and quotes, from the source", Icon: Newspaper },
];

const POS = ["left-[2%] top-[12%]", "right-[2%] top-[12%]", "left-[2%] bottom-[10%]", "right-[2%] bottom-[10%]"];

export function DigitalTrust() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [phase, setPhase] = useState<"looking" | "found">("looking");
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      setPhase("found");
      return;
    }
    let timers: ReturnType<typeof setTimeout>[] = [];
    let live = false;
    let i = 0;
    const step = () => {
      if (!live) return;
      setActive(i % 4);
      setPhase("looking");
      timers.push(setTimeout(() => live && setPhase("found"), 1100));
      timers.push(setTimeout(() => { i += 1; step(); }, 3300));
    };
    const io = new IntersectionObserver(
      ([e]) => {
        timers.forEach(clearTimeout);
        timers = [];
        live = e.isIntersecting;
        if (live) step();
      },
      { threshold: 0.3 },
    );
    if (ref.current) io.observe(ref.current);
    return () => {
      live = false;
      timers.forEach(clearTimeout);
      io.disconnect();
    };
  }, []);

  const cur = WHO[active];
  return (
    <section aria-labelledby="trust-title" className="relative overflow-hidden border-t border-ink/10 bg-paper py-24 md:py-32">
      <div className="container-ed grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow text-accent">Digital trust</p>
            <h2 id="trust-title" className="display mt-5 text-[clamp(2.6rem,5vw,4.8rem)] leading-[1]">
              People check you before they <span className="hl">trust you.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/70">
              A professional website of your own is the first thing they can rely on. It is yours, it is accurate, and it says what you want said.
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-2">
            {WHO.map((x, i) => (
              <li
                key={x.w}
                className={`flex items-start gap-4 rounded-xl border px-5 py-4 transition-[background-color,border-color,transform] duration-500 ${
                  i === active ? "translate-x-1 border-[#17233b] bg-[#17233b] text-[#f5efe3]" : "border-ink/12 bg-transparent"
                }`}
              >
                <span className={`mt-0.5 grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-500 ${i === active ? "bg-[#e6c27a] text-[#17233b]" : "bg-[#17233b]/8 text-[#17233b]"}`}>
                  <x.Icon aria-hidden weight="bold" className="size-5" />
                </span>
                <div>
                  <p className="display text-2xl leading-none">{x.w}</p>
                  <p className={`mt-1.5 text-[0.9375rem] leading-snug transition-colors duration-500 ${i === active ? "text-[#f5efe3]/80" : "text-ink/65"}`}>{x.t}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* the live picture */}
        <Reveal delay={0.1} className="lg:col-span-7">
          <div ref={ref} className="relative isolate aspect-[5/4] w-full overflow-hidden rounded-3xl bg-[radial-gradient(ellipse_at_50%_30%,#33496f,#17233b_72%)] shadow-[0_40px_80px_-40px_rgba(23,35,59,0.6)] sm:aspect-[16/11]" role="img" aria-label="An illustration: clients, partners, investors and the media each look a person up, and each finds the same accurate official website.">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/art/myth/cloud-soft.webp" alt="" aria-hidden loading="lazy" draggable={false} className="cloud-feather pointer-events-none absolute inset-x-[-10%] bottom-[-12%] -z-10 w-[120%] opacity-35" />
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-40 [background-image:radial-gradient(rgba(230,194,122,0.6)_1px,transparent_1.5px)] [background-size:38px_38px]" />

            {/* connecting beams: from the active checker to the profile */}
            <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full">
              {[
                ["14,22", "50,50"],
                ["86,22", "50,50"],
                ["14,78", "50,50"],
                ["86,78", "50,50"],
              ].map(([a, b], i) => (
                <line key={i} x1={a.split(",")[0]} y1={a.split(",")[1]} x2={b.split(",")[0]} y2={b.split(",")[1]} stroke="#e6c27a" strokeWidth="0.35" strokeDasharray="1.2 1.6" opacity={i === active ? 0.95 : 0.2} style={{ transition: "opacity 0.5s" }}>
                  {i === active && !still && <animate attributeName="stroke-dashoffset" from="0" to="-5.6" dur="0.9s" repeatCount="indefinite" />}
                </line>
              ))}
            </svg>

            {/* the four checkers */}
            {WHO.map((x, i) => (
              <div key={x.w} className={`absolute ${POS[i]} flex items-center gap-2.5 rounded-full border px-3.5 py-2 text-sm backdrop-blur-sm transition-[background-color,border-color,transform] duration-500 ${i === active ? "scale-105 border-[#e6c27a] bg-[#e6c27a] text-[#17233b]" : "border-[#e6c27a]/35 bg-[#17233b]/70 text-[#f5efe3]/85"}`}>
                <x.Icon aria-hidden weight="bold" className="size-4 shrink-0" />
                <span className="font-medium">{x.w}</span>
                {i === active && phase === "looking" && !still && <MagnifyingGlass aria-hidden weight="bold" className="size-4 shrink-0 animate-pulse" />}
              </div>
            ))}

            {/* the profile: one accurate official site */}
            <div className="absolute left-1/2 top-1/2 w-[56%] max-w-[22rem] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl bg-[#f5efe3] text-[#17233b] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
              <div className="flex items-center gap-1.5 bg-[#17233b]/8 px-3 py-2">
                <i className="size-2 rounded-full bg-[#17233b]/25" /><i className="size-2 rounded-full bg-[#17233b]/25" /><i className="size-2 rounded-full bg-[#17233b]/25" />
                <span className="ml-2 flex-1 truncate rounded bg-white/80 px-2 py-0.5 font-mono text-[0.625rem] text-ink/60">alexmorgan.com</span>
                <SealCheck aria-hidden weight="fill" className="size-4 shrink-0 text-accent" />
              </div>
              <div className="px-4 py-4 sm:px-5">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#17233b] font-display text-lg text-[#e6c27a]">AM</span>
                  <div className="min-w-0">
                    <p className="display text-2xl leading-none">Alex Morgan</p>
                    <p className="mt-1 truncate font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-ink/55">Founder · Advisor</p>
                  </div>
                </div>
                <div className="mt-4 space-y-1.5" aria-hidden>
                  <span className="block h-1.5 w-full rounded-full bg-[#17233b]/12" />
                  <span className="block h-1.5 w-5/6 rounded-full bg-[#17233b]/12" />
                  <span className="block h-1.5 w-2/3 rounded-full bg-[#17233b]/12" />
                </div>
                <p key={`${active}-${phase}`} className="mt-4 flex min-h-[2.5rem] items-start gap-2 rounded-md bg-[#17233b] px-3 py-2 text-xs leading-snug text-[#f5efe3] animate-[fadeUp_0.4s_ease-out_both]">
                  {phase === "looking" ? (
                    <>
                      <MagnifyingGlass aria-hidden weight="bold" className="mt-px size-3.5 shrink-0 text-[#e6c27a]" />
                      <span>A {cur.w === "The media" ? "journalist" : cur.w.toLowerCase().replace(/s$/, "")} is looking you up…</span>
                    </>
                  ) : (
                    <>
                      <SealCheck aria-hidden weight="fill" className="mt-px size-3.5 shrink-0 text-[#e6c27a]" />
                      <span>Found: {cur.found}</span>
                    </>
                  )}
                </p>
              </div>
            </div>
            <p className="absolute inset-x-0 bottom-3 text-center font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-[#f5efe3]/55">Illustration · placeholder person</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
