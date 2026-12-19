"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Check, Star, Globe, BracketsCurly, MagnifyingGlass, ArrowRight } from "@phosphor-icons/react";

/* The interactive pieces of the Attention, Leads and Visibility sections. They are written here, in the style of the
   React Bits examples the studio chose. None of them shows a number that was not typed or ticked by the visitor. */

/* A line of words travelling along an arc. */
export function CurvedLoop({ text }: { text: string }) {
  const id = useId();
  const path = useRef<SVGTextPathElement>(null);
  const still = useReducedMotion();
  const line = `${text} `.repeat(6);
  useEffect(() => {
    if (still) return;
    let raf = 0;
    let x = 0;
    const tick = () => {
      const el = path.current;
      const unit = el ? el.getComputedTextLength() / 6 : 0;
      if (el && unit) {
        x = (x - 0.8) % unit;
        el.setAttribute("startOffset", `${x}`);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [still]);
  return (
    <svg className="lpz-loop" viewBox="0 0 1440 220" aria-hidden>
      <path id={id} d="M -40 50 Q 720 250 1480 50" fill="none" />
      <text>
        <textPath ref={path} href={`#${id}`}>{line}</textPath>
      </text>
    </svg>
  );
}

/* The studio's client rating, stated once beside the Attention copy and shown per client further down. */
export function RatingCard() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const [count, setCount] = useState(0);
  const [run, setRun] = useState(0);
  /* fill one star at a time each time the card comes on screen, or when the visitor asks for it again */
  useEffect(() => {
    const el = ref.current;
    if (!el || still) return;
    let timers: ReturnType<typeof setTimeout>[] = [];
    const stop = () => timers.forEach(clearTimeout);
    const io = new IntersectionObserver(
      ([e]) => {
        stop();
        setCount(0);
        if (e.isIntersecting) timers = [1, 2, 3, 4, 5].map((n) => setTimeout(() => setCount(n), 450 * n));
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => { io.disconnect(); stop(); };
  }, [still, run]);
  const shown = still ? 5 : count;
  return (
    <div ref={ref} className={`lpz-panel lpz-rate ${shown === 5 ? "is-full" : ""}`}>
      <button type="button" className={`lpz-stars ${shown === 5 ? "is-full" : ""}`} onClick={() => setRun((r) => r + 1)} aria-label="Rated five out of five. Play the stars again">
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} aria-hidden className={`lpz-star ${i < shown ? "is-on" : ""}`} style={{ "--i": i } as React.CSSProperties}>
            <Star weight="fill" />
            {/* eight sparks thrown out as the star lands */}
            {Array.from({ length: 8 }, (_, k) => (
              <i key={k} style={{ "--a": `${k * 45}deg` } as React.CSSProperties} />
            ))}
          </span>
        ))}
      </button>
      <p className={`lpz-quality ${shown === 5 ? "is-on" : ""}`}>Excellent quality</p>
      <p className="lpz-title">All our clients have rated us five stars.</p>
      <a className="lpz-btn" href="#reviews">
        See who
        <ArrowRight aria-hidden weight="bold" />
      </a>
    </div>
  );
}

/* A segmented meter that fills as the visitor ticks what they want their website to have. */
export function ReadyMeter({ items }: { items: string[][] }) {
  const [has, setHas] = useState<string[]>([]);
  const segments = 48;
  const filled = Math.round((has.length / items.length) * segments);
  const wanted = items.filter(([t]) => has.includes(t)).map(([t]) => t.toLowerCase());
  const message = wanted.length
    ? `Hi RURO, I want my website to have: ${wanted.join(", ")}. Can you help?`
    : "Hi RURO, I'd like to talk about what my website needs to bring in leads.";
  return (
    <div className="lpz-panel lpz-meter">
      <div className="lpz-meter-head">
        <p className="lpz-title">What do you want your website to have?</p>
        <p aria-live="polite"><b>{has.length}</b> of {items.length} picked</p>
      </div>
      <div aria-hidden className="lpz-bar">
        {Array.from({ length: segments }, (_, i) => (
          <span key={i} className={i < filled ? "is-on" : ""} />
        ))}
      </div>
      <ul>
        {items.map(([t, d]) => {
          const on = has.includes(t);
          return (
            <li key={t}>
              <button type="button" aria-pressed={on} onClick={() => setHas((h) => (h.includes(t) ? h.filter((x) => x !== t) : [...h, t]))}>
                <span className="lpz-tick">{on && <Check aria-hidden weight="bold" />}</span>
                <span>
                  <b>{t}</b>
                  <small>{d}</small>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <a className="lpz-btn" href={`/wa?m=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" data-track="cta_click" data-track-label="Lead checklist">
        {wanted.length ? "Send us your picks" : "Ask us what you need"}
        <ArrowRight aria-hidden weight="bold" />
      </a>
    </div>
  );
}

/* A search played out in a chat window: the question is typed, the work ticks by, and your website turns up as a source.
   It is an illustration, labelled as one: no engine is queried and no result is promised. */
const ASKS = [
  { app: "ChatGPT", logo: "openai", q: "Who can build a website for my business?" },
  { app: "Gemini", logo: "gemini-color", q: "Is there a good studio near me for this?" },
  { app: "Claude", logo: "claude-color", q: "Tell me about this founder and their work." },
];
const STEPS = ["Reading the question", "Looking for sources", "Reading what your website says"];
export function ThoughtLine() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const [seen, setSeen] = useState(false);
  const [at, setAt] = useState(0);
  const [tick, setTick] = useState(0);
  const q = ASKS[at].q;
  /* one tick a character while typing, then a pause for each step, the answer, and on to the next question */
  const typed = q.length;
  const stepAt = [typed + 14, typed + 34, typed + 54];
  const answerAt = typed + 68;
  const end = answerAt + 90;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen || still) return;
    const t = setInterval(() => setTick((n) => n + 1), 45);
    return () => clearInterval(t);
  }, [seen, still]);
  useEffect(() => {
    if (tick >= end) {
      setTick(0);
      setAt((i) => (i + 1) % ASKS.length);
    }
  }, [tick, end]);

  const now = still ? answerAt : tick;
  return (
    <div ref={ref} className="lpz-panel lpz-chat">
      <div className="lpz-apps" role="tablist" aria-label="Choose an assistant">
        {ASKS.map((a, i) => (
          <button key={a.app} type="button" role="tab" aria-selected={at === i} onClick={() => { setAt(i); setTick(0); }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/logos/ai/${a.logo}.svg`} alt="" width={16} height={16} />
            {a.app}
          </button>
        ))}
      </div>
      <p className="lpz-bubble" aria-label={q}>
        <span aria-hidden>{q.slice(0, now)}</span>
        {now < typed && <i aria-hidden />}
      </p>
      <ul className="lpz-steps">
        {STEPS.map((st, i) => {
          const from = i ? stepAt[i - 1] : typed;
          if (now < from) return null;
          const done = now >= stepAt[i];
          return (
            <li key={st} className={done ? "is-done" : ""}>
              <span aria-hidden>{done && <Check weight="bold" />}</span>
              {st}
            </li>
          );
        })}
      </ul>
      {now >= answerAt && (
        <div className="lpz-answer">
          <p>Here is a site that answers that clearly:</p>
          <div>
            <Globe aria-hidden weight="bold" />
            <span>
              <b>yourwebsite.com</b>
              <small>Clear services, real proof, structured data</small>
            </span>
          </div>
        </div>
      )}
      <p className="lpz-note">Illustration, not a promise</p>
    </div>
  );
}

/* Overlapping source icons; choosing one shows what it covers. */
const ICONS = [Globe, BracketsCurly, MagnifyingGlass];
export function SourceStack({ sources }: { sources: { head: string; items: string[] }[] }) {
  const [at, setAt] = useState(0);
  return (
    <div className="lpz-panel lpz-sources">
      <div className="lpz-stack" role="tablist" aria-label="What search tools read">
        {sources.map((s, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <button key={s.head} type="button" role="tab" aria-selected={at === i} aria-label={s.head} onClick={() => setAt(i)} style={{ zIndex: at === i ? 4 : 3 - i }}>
              <Icon aria-hidden weight="bold" />
            </button>
          );
        })}
        <span>Sources we prepare</span>
      </div>
      <div key={at} role="tabpanel" className="lpz-excerpt">
        <p className="lpz-title">{sources[at].head}</p>
        <ul>
          {sources[at].items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
