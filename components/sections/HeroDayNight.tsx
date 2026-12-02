"use client";

import { ArrowRight, WhatsappLogo } from "@phosphor-icons/react";
import { HeroDust } from "./HeroDust";
import { wa } from "@/lib/site";

/* The home page hero: one painting, night on the left and day on the right, joined by Athena's cape flowing across into the golden
   gown of the woman with the sun halo. The painting is public/art/hero2/day-night-ref.webp, used as the whole hero.

   It belongs to the rest of the site: the headline uses the site's own gold italic on dark, the action is the site's cream
   rectangular button (with a slow shine), and the foot of the picture fades into the site's ivory so it flows into the next section.

   It is alive, but gently, and nothing moves with the pointer: the picture breathes very slowly, a soft band of light drifts across
   the cape now and then, both halos pulse, the stars on the night side twinkle, and golden sparks rise over the day side.
   On a wide screen the whole painting fits the width and its floor carries on below; on a tall or narrow screen it covers the
   screen, using its own tall painting (public/art/hero2/day-night-mobile.webp), with the headline at the top and the copy and button on the floor. Under reduced motion it is still. */

export function HeroDayNight() {
  return (
    <section data-nav-dark aria-labelledby="hero-title" className="relative isolate flex h-[100svh] min-h-[40rem] flex-col items-center justify-start overflow-hidden bg-[#0a1230] text-[#f5efe3] lg:max-h-[62rem]">
      {/* the painting */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className={`absolute inset-0 [@media(min-aspect-ratio:4/3)]:inset-auto [@media(min-aspect-ratio:4/3)]:left-0 [@media(min-aspect-ratio:4/3)]:top-0 [@media(min-aspect-ratio:4/3)]:aspect-[1672/941] [@media(min-aspect-ratio:4/3)]:w-full`}>
          <picture>
            <source media="(min-aspect-ratio: 4/3)" srcSet="/art/hero2/day-night-ref.webp" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/art/hero2/day-night-mobile.webp"
              alt=""
              draggable={false}
              className="hl-anim size-full max-w-none select-none object-cover [object-position:50%_50%] [@media(min-aspect-ratio:4/3)]:size-[103%] [@media(min-aspect-ratio:4/3)]:-translate-x-[1.5%] [@media(min-aspect-ratio:4/3)]:-translate-y-[1.5%] [@media(min-aspect-ratio:4/3)]:animate-[heroBreathe_26s_ease-in-out_infinite]"
            />
          </picture>
          {/* stars on the night side twinkle */}
          <span className="hl-anim absolute inset-y-0 left-0 w-[42%] opacity-60 [background-image:radial-gradient(rgba(255,255,255,0.95)_0.8px,transparent_1.4px),radial-gradient(rgba(190,215,255,0.9)_0.7px,transparent_1.2px)] [background-position:0_0,37px_53px] [background-size:83px_83px,127px_127px] [mask-image:linear-gradient(to_bottom,#000_45%,transparent_80%)]" style={{ animation: "starTwinkle 5s ease-in-out infinite" }} />
          {/* a soft band of light drifts slowly across the cape, now and then, and both halos pulse (wide screens, where their places are exact) */}
          <span className={`hl-anim absolute hidden inset-y-[18%] left-[18%] w-[34%] -skew-x-[18deg] bg-[linear-gradient(to_right,transparent,rgba(255,226,170,0.16),transparent)] mix-blend-screen blur-[18px] [@media(min-aspect-ratio:4/3)]:block`} style={{ animation: "lightDrift 16s ease-in-out infinite" }} />
          <span className={`hl-anim absolute hidden left-[19.7%] top-[23%] size-[22%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,220,140,0.5),transparent)] mix-blend-screen [@media(min-aspect-ratio:4/3)]:block`} style={{ animation: "arcPulse 5s ease-in-out infinite" }} />
          <span className={`hl-anim absolute hidden left-[87.5%] top-[19%] size-[20%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,240,190,0.7),transparent)] mix-blend-screen [@media(min-aspect-ratio:4/3)]:block`} style={{ animation: "arcPulse 6s ease-in-out infinite 1s" }} />
        </div>
        {/* the floor carries on below the picture, in its own colours, so the whole painting fits the width of a wide screen */}
        <div className={`absolute inset-x-0 bottom-0 top-[calc(100vw*941/1672-3rem)] hidden bg-[linear-gradient(to_right,#12163c_0%,#2a2152_28%,#8a4318_60%,#e69a45_100%)] [mask-image:linear-gradient(to_bottom,transparent,#000_3rem)] [@media(min-aspect-ratio:4/3)]:block`} />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#050a22]/50 to-transparent" />
        {/* a quiet pool of the night sky behind the words, so they stay easy to read (stronger on a narrow screen, where they sit over the picture) */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(6,12,40,0.62),rgba(6,12,40,0.12)_38%,rgba(6,12,40,0.12)_62%,rgba(6,12,40,0.7))] [@media(min-aspect-ratio:4/3)]:hidden" />
        <div className="absolute inset-0 bg-[radial-gradient(30%_40%_at_50%_22%,rgba(6,12,40,0.62),rgba(6,12,40,0.28)_62%,transparent_100%)]" />
        {/* the foot of the picture fades into the site's ivory, so it flows into the next section */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-[#f7f3eb]/95" />
      </div>

      <div aria-hidden className={`pointer-events-none absolute inset-0 z-[1] [@media(min-aspect-ratio:4/3)]:[mask-image:linear-gradient(to_right,transparent_40%,#000_65%)]`}>
        <HeroDust color="255,200,110" rise={1.5} />
      </div>

      {/* the words: at the top centre, on the dark swirl of night sky between the two figures */}
      <div className="container-ed relative z-10 flex flex-1 flex-col items-center pb-8 pt-24 text-center md:pt-32 [@media(min-aspect-ratio:4/3)]:flex-none [@media(min-aspect-ratio:4/3)]:pb-0">
        <p className="rise-in inline-flex items-center rounded-full border border-[#e6c27a]/60 bg-[#0c1a45]/70 px-5 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-[#e6c27a]" style={{ "--d": "0.05s" } as React.CSSProperties}>
          Personal websites for founders and executives
        </p>
        <h1 id="hero-title" className="display rise-in mt-6 max-w-[36rem] text-[clamp(2.3rem,3.9vw,4.1rem)] leading-[1] tracking-[-0.03em] text-[#f5efe3] [text-shadow:0_2px_30px_rgba(8,12,40,0.85)]" style={{ "--d": "0.15s" } as React.CSSProperties}>
          Your reputation deserves <span className="hl-on-dark [text-shadow:0_2px_30px_rgba(8,12,40,0.85)]">a digital presence of its own.</span>
        </h1>
        <div className="mt-auto flex flex-col items-center [@media(min-aspect-ratio:4/3)]:mt-0">
        <p className="rise-in mt-5 max-w-[30rem] text-[0.8125rem] leading-snug md:text-base md:leading-relaxed text-[#f5efe3]/92 [text-shadow:0_1px_18px_rgba(8,12,40,0.9)] md:text-[1.0625rem]" style={{ "--d": "0.3s" } as React.CSSProperties}>
          RURO creates bespoke personal websites for founders, executives and influential individuals. We turn your story, achievements, experience and professional identity into a website that represents you.
        </p>
        <div className="rise-in mt-5 md:mt-8" style={{ "--d": "0.45s" } as React.CSSProperties}>
          {/* the site's own action on a dark ground: cream, rectangular, navy text, WhatsApp, with a slow shine */}
          <a
            href={wa.personal}
            target="_blank"
            rel="noopener noreferrer"
            data-track="cta_click"
            data-track-label="Build Your Personal Website"
            className="group relative inline-flex min-h-12 items-center gap-3 overflow-hidden rounded-lg bg-[#f5efe3] px-6 text-[0.9375rem] font-semibold md:min-h-14 md:px-8 md:text-base text-[#17233b] shadow-[0_18px_40px_-14px_rgba(0,0,0,0.7)] transition-[background-color] duration-300 hover:bg-white"
          >
            <span aria-hidden className="hl-anim pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-20deg] bg-[linear-gradient(to_right,transparent,rgba(255,255,255,0.7),transparent)]" style={{ animation: "ctaShine 6s ease-in-out infinite" }} />
            <WhatsappLogo aria-hidden weight="fill" className="relative size-6 shrink-0 text-[#1fa855]" />
            <span className="relative">Build Your Personal Website</span>
            <ArrowRight aria-hidden weight="bold" className="relative size-5 shrink-0" />
          </a>
        </div>
        </div>
      </div>
    </section>
  );
}
