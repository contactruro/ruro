import Link from "next/link";
import { ArrowRight, Check, MagnifyingGlass, Sparkle } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "../ui/Reveal";
import { ResultsMetrics } from "./ResultsMetrics";

/* Results, understood at a glance. Three things, each readable in a second:
   1. A mock AI search (labelled as an example, never as a client result) with what we set up beside it.
   2. Four measured figures as gauges: real Lighthouse numbers from delivered sites (one run, 21 October 2026).
   3. A one-line strip for how any business result is reported. Revenue, leads and rankings are shown only if verified. */

const SETUP = ["Official website", "Structured data", "Verified profiles", "Tested and recorded"];

const REPORT = ["Before", "After", "Impact", "Timeframe", "Attribution"];

export function HomeResults() {
  return (
    <section aria-labelledby="results-title" className="relative overflow-hidden bg-tone py-24 md:py-32">
      <div className="container-ed">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-accent">Results</p>
          <h2 id="results-title" className="display mt-5 text-[clamp(2.7rem,6vw,5.4rem)] leading-[1] text-[#17233b]">
            Results that go <span className="hl">beyond the website.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* 1. Found by AI */}
          <Reveal className="lg:col-span-5">
            <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-[#17233b] p-7 text-[#f5efe3] md:p-9">
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-[#e6c27a]">Be found by search and AI</p>
              <div className="mt-6 rounded-xl bg-[#f5efe3] p-4 text-ink shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)]">
                <div className="flex items-center gap-3 rounded-lg bg-white px-4 py-3 ring-1 ring-[#17233b]/15">
                  <MagnifyingGlass aria-hidden weight="bold" className="size-5 shrink-0 text-accent" />
                  <span className="text-[0.9375rem] text-[#17233b]">Top 10 LinkedIn coaches</span>
                </div>
                <div className="mt-3 flex items-start gap-3 rounded-lg px-2 py-2">
                  <Sparkle aria-hidden weight="fill" className="mt-0.5 size-5 shrink-0 text-[#c9a24a]" />
                  <div className="w-full space-y-2" aria-hidden>
                    <span className="block h-2.5 w-11/12 animate-pulse rounded-full bg-[#17233b]/12" />
                    <span className="block h-2.5 w-9/12 animate-pulse rounded-full bg-[#17233b]/12 [animation-delay:200ms]" />
                    <span className="block h-2.5 w-10/12 animate-pulse rounded-full bg-[#17233b]/12 [animation-delay:400ms]" />
                  </div>
                </div>
                <p className="mt-3 border-t border-[#17233b]/12 pt-3 text-center font-mono text-[0.625rem] uppercase tracking-[0.14em] text-ink/55">Example only · not a client result</p>
              </div>
              <ul className="mt-7 grid grid-cols-2 gap-3 text-[0.9375rem]">
                {SETUP.map((s) => (
                  <li key={s} className="flex items-center gap-2.5">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#e6c27a] text-[#17233b]">
                      <Check aria-hidden weight="bold" className="size-3.5" />
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-7 text-sm leading-relaxed text-[#f5efe3]/70">Every test is dated and recorded. We never promise a placement.</p>
            </article>
          </Reveal>

          {/* 2. Measured */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <article className="flex h-full flex-col rounded-2xl border border-[#17233b]/15 bg-white/75 p-7 md:p-9">
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-accent">Built to create measurable impact</p>
              <div className="mt-8">
                <ResultsMetrics />
              </div>
            </article>
          </Reveal>
        </div>

        {/* 3. How a business result is reported */}
        <Reveal className="mt-6">
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl bg-[#17233b] px-7 py-6 text-[#f5efe3] md:flex-row md:px-9">
            <p className="max-w-xs text-center text-[0.9375rem] leading-snug md:text-left">
              A business result is shown only when the client has verified it, in this order:
            </p>
            <ol className="flex flex-wrap items-center justify-center gap-x-2 gap-y-3">
              {REPORT.map((r, i) => (
                <li key={r} className="flex items-center gap-2">
                  <span className="rounded-full border border-[#e6c27a]/60 px-4 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-[#e6c27a]">{r}</span>
                  {i < REPORT.length - 1 && <ArrowRight aria-hidden weight="bold" className="size-3.5 text-[#e6c27a]/60" />}
                </li>
              ))}
            </ol>
            <Link href="/projects" data-track="cta_click" data-track-label="See the projects" className="group inline-flex shrink-0 items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#f5efe3]">
              <span className="link-underline">See the projects</span>
              <ArrowRight aria-hidden weight="bold" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
        <p className="mt-4 text-center text-sm text-ink/55">Lighthouse results from one run on delivered sites, 21 October 2026. They describe that run, not every visitor.</p>
      </div>
    </section>
  );
}
