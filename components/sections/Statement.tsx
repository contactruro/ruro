"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

/* One large statement, set apart from the hero. Words start quiet and wake one at a time as they
   cross the reading line, in reading order. The text is real and fully visible without
   JavaScript, and under reduced motion. */
const sentences = [
  "Before they meet you, they search for you.",
  "What they find shapes how they see you.",
];

export function Statement() {
  const words = sentences.map((s) => s.split(" "));
  const total = words.flat().length;
  const refs = useRef<(HTMLSpanElement | null)[]>([]);
  const [armed, setArmed] = useState(false);
  const [on, setOn] = useState<boolean[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setArmed(true);
    setOn(Array.from({ length: total }, () => false));
    // The reading line sits 35% up from the bottom of the screen: a word is awake once its top has crossed it.
    const io = new IntersectionObserver(
      (entries) => {
        setOn((prev) => {
          const next = [...prev];
          for (const e of entries) {
            const i = Number((e.target as HTMLElement).dataset.i);
            next[i] = e.boundingClientRect.top < (e.rootBounds?.bottom ?? window.innerHeight);
          }
          return next;
        });
      },
      { rootMargin: "0px 0px -35% 0px", threshold: [0, 1] },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [total]);

  let n = -1;
  return (
    <section aria-labelledby="statement-label" className="relative overflow-hidden tone-peach bg-tone pt-24 md:pt-36 pb-[19rem] sm:pb-[21rem] lg:pb-[23rem]">
      <div className="relative z-10 container-ed flex flex-col items-center text-center">
        <p id="statement-label" className="eyebrow text-accent">
          The problem
        </p>
        <div className="mt-8 flex flex-col items-center">
          <p className="display mx-auto max-w-4xl text-4xl md:text-5xl xl:text-6xl">
            {words.map((ws, si) => (
              <span key={si} className="block pb-2 last:pb-0">
                {ws.map((w) => {
                  n += 1;
                  const i = n;
                  return (
                    <span key={i}>
                      <span
                        ref={(el) => {
                          refs.current[i] = el;
                        }}
                        data-i={i}
                        data-on={armed ? on[i] : undefined}
                        className={armed ? "wr" : undefined}
                      >
                        {w}
                      </span>{" "}
                    </span>
                  );
                })}
              </span>
            ))}
          </p>
          <Link
            href="/journal/what-happens-when-someone-googles-your-name"
            data-track="nav_click"
            data-track-target="statement-essay"
            className="group mt-12 inline-flex items-center gap-2 font-semibold text-accent"
          >
            <span className="link-underline">Read: what people find when they search your name</span>
            <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
      {/* A faint painted landscape across the foot of the section, then the two hands over it, both behind the words. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/art/frames/vineyard.webp" alt="" aria-hidden loading="lazy" draggable={false} className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[75%] w-full select-none object-cover object-bottom opacity-[0.22] [mask-image:linear-gradient(to_top,#000_40%,transparent_100%)]" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/art/frames/hands.webp" alt="" aria-hidden loading="lazy" draggable={false} className="jr-float pointer-events-none absolute inset-x-0 bottom-6 z-0 mx-auto w-[min(32rem,92vw)] select-none [mask-image:linear-gradient(to_right,transparent_0,#000_14%,#000_86%,transparent_100%)]" style={{ "--fa": "5px" } as React.CSSProperties} />
    </section>
  );
}
