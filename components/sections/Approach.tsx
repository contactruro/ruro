import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "../ui/Reveal";
import { COMMERCIAL_STEPS, PERSONAL_STEPS, SEARCH_NOTE, type Step } from "@/lib/approach";

/* The home page version: two doors, side by side. Each is a tall card with its own sculpture, a six-step path you can read
   in a few seconds, and one button to the full page. Personal is midnight blue and gold; commercial is warm white and red. */

function Path({ steps, tone }: { steps: Step[]; tone: "dark" | "light" }) {
  const line = tone === "dark" ? "bg-[#e6c27a]/35" : "bg-[#17233b]/20";
  const dot = tone === "dark" ? "border-[#e6c27a] text-[#e6c27a]" : "border-accent text-accent";
  return (
    <ol className="relative mt-8 flex flex-col gap-3.5">
      <span aria-hidden className={`absolute bottom-4 left-[0.95rem] top-4 w-px ${line}`} />
      {steps.map((s) => (
        <li key={s.n} className="relative flex items-center gap-4">
          <span className={`relative z-10 grid size-8 shrink-0 place-items-center rounded-full border text-sm font-semibold ${dot} ${tone === "dark" ? "bg-[#17233b]" : "bg-[#fffdf8]"}`}>{s.n}</span>
          <span className="display text-xl leading-none md:text-2xl">{s.title}</span>
        </li>
      ))}
    </ol>
  );
}

export function TwoApproaches() {
  return (
    <section id="approaches" aria-labelledby="approaches-title" className="relative overflow-hidden bg-tone py-24 md:py-32">
      <div className="container-ed">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-accent">How we work</p>
          <h2 id="approaches-title" className="display mt-5 text-[clamp(2.6rem,5.6vw,5.2rem)] leading-[1] text-[#17233b]">
            Two kinds of website. <span className="hl">Two ways of working.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* personal */}
          <Reveal>
            <article className="relative isolate flex min-h-[40rem] flex-col overflow-hidden rounded-3xl bg-[radial-gradient(ellipse_at_80%_30%,#33496f,#17233b_70%)] p-8 text-[#f5efe3] md:p-12">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/art/myth/cloud-soft.webp" alt="" aria-hidden loading="lazy" draggable={false} className="cloud-feather pointer-events-none absolute inset-x-[-10%] bottom-[-8%] -z-10 w-[120%] opacity-40" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/art/myth/statue-suit.webp" alt="" aria-hidden loading="lazy" draggable={false} className="jr-float pointer-events-none absolute bottom-0 right-[-2%] -z-10 hidden h-[78%] w-auto select-none drop-shadow-[0_20px_22px_rgba(0,0,0,0.55)] sm:block" style={{ "--fa": "6px" } as React.CSSProperties} />
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-[#e6c27a]">Our main work</p>
              <h3 className="display mt-4 text-5xl leading-[1] md:text-6xl">Personal websites</h3>
              <p className="mt-4 max-w-[17rem] text-lg leading-snug text-[#f5efe3]/80 sm:max-w-xs">Built around one person. Your story, in your words.</p>
              <div className="max-w-[16rem] sm:max-w-none"><Path steps={PERSONAL_STEPS} tone="dark" /></div>
              <Link href="/process#personal" data-track="cta_click" data-track-label="Explore Personal Website Approach" className="group mt-auto inline-flex min-h-13 w-fit items-center gap-3 self-start rounded-lg bg-[#f5efe3] px-7 text-[0.9375rem] font-semibold text-[#17233b] transition-colors duration-300 hover:bg-white">
                <span>Explore Personal Website Approach</span>
                <ArrowRight aria-hidden weight="bold" className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </article>
          </Reveal>

          {/* commercial */}
          <Reveal delay={0.08}>
            <article className="relative isolate flex min-h-[40rem] flex-col overflow-hidden rounded-3xl border border-[#17233b]/20 bg-[#fffdf8] p-8 md:p-12">
              <span aria-hidden className="pointer-events-none absolute bottom-0 right-5 -z-10 hidden h-[62%] w-[31%] rounded-t-full bg-[radial-gradient(ellipse_at_50%_25%,#33496f,#17233b_75%)] sm:block" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/art/myth/thinker-laptop.webp" alt="" aria-hidden loading="lazy" draggable={false} className="jr-float pointer-events-none absolute bottom-0 right-[-2%] -z-10 hidden h-[44%] w-auto max-w-[40%] select-none object-contain object-bottom drop-shadow-[0_18px_20px_rgba(0,0,0,0.45)] sm:block" style={{ "--fa": "6px" } as React.CSSProperties} />
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-accent">Also</p>
              <h3 className="display mt-4 text-5xl leading-[1] text-[#17233b] md:text-6xl">Commercial websites</h3>
              <p className="mt-4 max-w-[17rem] text-lg leading-snug text-ink/75 sm:max-w-xs">Built around a business. Clear offer, more enquiries.</p>
              <div className="max-w-[16rem] text-[#17233b] sm:max-w-none"><Path steps={COMMERCIAL_STEPS} tone="light" /></div>
              <Link href="/process#commercial" data-track="cta_click" data-track-label="Explore Commercial Website Approach" className="group mt-auto inline-flex min-h-13 w-fit items-center gap-3 self-start rounded-lg bg-[#17233b] px-7 text-[0.9375rem] font-medium text-[#f5efe3] transition-colors duration-300 hover:bg-[#2e4163]">
                <span>Explore Commercial Website Approach</span>
                <ArrowRight aria-hidden weight="bold" className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </article>
          </Reveal>
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed text-ink/55">{SEARCH_NOTE}</p>
      </div>
    </section>
  );
}
