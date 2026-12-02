"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, Buildings, EnvelopeSimple, Globe, MagnifyingGlass, SealCheck, Sparkle } from "@phosphor-icons/react";

/* A live, looping picture of asking an AI assistant about a person, three questions in a row. Each question is typed into the
   bar, sent, answered word by word, and the answer shows where it came from. The answers draw on the person's official
   website, which is the point: it is the one place that gives them accurate things to say.

   It is an ILLUSTRATION: a placeholder person, no real AI output, and it says so on the card. Under reduced motion it shows
   the finished conversation and does not move. */

type Extra = "sources" | "ventures" | "contact";
type Turn = { q: string; a: string; extra: Extra };

const TURNS: Turn[] = [
  {
    q: "Who is Alex Morgan, and what do they do?",
    a: "Alex Morgan is a founder who builds and advises technology companies. Their official website lists their biography, ventures, talks and how to get in touch.",
    extra: "sources",
  },
  {
    q: "What have they built?",
    a: "According to their official site, three things:",
    extra: "ventures",
  },
  {
    q: "How can I get in touch?",
    a: "Their website has a contact page with the details they want shared.",
    extra: "contact",
  },
];

const SOURCES = ["alexmorgan.com", "linkedin.com/in/alexmorgan", "Company site"];
const VENTURES = [
  { n: "Northwind", d: "Founder · software for logistics teams" },
  { n: "Lattice Labs", d: "Advisor · early-stage technology" },
  { n: "The Long Game", d: "Author · a newsletter on building well" },
];

type Phase = "idle" | "typing" | "sent" | "thinking" | "answering" | "done";

export function AiChatDemo() {
  const root = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const [finished, setFinished] = useState(0); // turns fully shown
  const [turn, setTurn] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [typed, setTyped] = useState("");
  const [answer, setAnswer] = useState("");
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      setFinished(TURNS.length);
      return;
    }
    let live = false;
    let run = 0;
    const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
    async function loop(my: number) {
      const ok = () => live && run === my;
      while (ok()) {
        setFinished(0);
        setPhase("idle");
        setTyped("");
        setAnswer("");
        await wait(700);
        for (let t = 0; t < TURNS.length && ok(); t++) {
          const { q, a } = TURNS[t];
          setTurn(t);
          setPhase("typing");
          for (let i = 1; i <= q.length && ok(); i++) {
            setTyped(q.slice(0, i));
            await wait(34);
          }
          await wait(380);
          setPhase("sent");
          setTyped("");
          await wait(350);
          setPhase("thinking");
          await wait(1100);
          setPhase("answering");
          const words = a.split(" ");
          for (let i = 1; i <= words.length && ok(); i++) {
            setAnswer(words.slice(0, i).join(" "));
            await wait(55);
          }
          setPhase("done");
          await wait(2300);
          setFinished(t + 1);
          setAnswer("");
          setPhase("idle");
          await wait(500);
        }
        await wait(4200);
      }
    }
    const io = new IntersectionObserver(
      ([e]) => {
        live = e.isIntersecting;
        run += 1;
        if (live) loop(run);
      },
      { threshold: 0.3 },
    );
    if (root.current) io.observe(root.current);
    return () => {
      live = false;
      run += 1;
      io.disconnect();
    };
  }, []);

  // keep the newest message in view
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: still ? "auto" : "smooth" });
  }, [finished, phase, answer, still]);

  const extraFor = (e: Extra) => {
    if (e === "sources")
      return (
        <div className="mt-4 flex flex-wrap items-center gap-2" style={{ animation: "fadeUp 0.5s ease-out both" }}>
          <span className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-[#f5efe3]/50">Sources</span>
          {SOURCES.map((s, i) => (
            <span key={s} className="inline-flex items-center gap-1.5 rounded-full border border-[#e6c27a]/50 px-3 py-1 text-xs text-[#e6c27a]" style={{ animation: "fadeUp 0.5s ease-out both", animationDelay: `${i * 120}ms` }}>
              <span className="grid size-4 place-items-center rounded-full bg-[#e6c27a] font-mono text-[0.5625rem] font-bold text-[#17233b]">{i + 1}</span>
              {s}
            </span>
          ))}
        </div>
      );
    if (e === "ventures")
      return (
        <ul className="mt-3 grid gap-2 sm:grid-cols-3" style={{ animation: "fadeUp 0.5s ease-out both" }}>
          {VENTURES.map((v, i) => (
            <li key={v.n} className="rounded-xl border border-[#e6c27a]/35 bg-white/5 p-3" style={{ animation: "fadeUp 0.5s ease-out both", animationDelay: `${i * 140}ms` }}>
              <Buildings aria-hidden weight="duotone" className="size-5 text-[#e6c27a]" />
              <p className="display mt-2 text-xl leading-none text-[#f5efe3]">{v.n}</p>
              <p className="mt-1.5 text-xs leading-snug text-[#f5efe3]/65">{v.d}</p>
            </li>
          ))}
        </ul>
      );
    return (
      <div className="mt-3 flex items-center gap-3 rounded-xl border border-[#e6c27a]/35 bg-white/5 p-3.5" style={{ animation: "fadeUp 0.5s ease-out both" }}>
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#e6c27a] text-[#17233b]">
          <EnvelopeSimple aria-hidden weight="bold" className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-[#f5efe3]">alexmorgan.com/contact</p>
          <p className="flex items-center gap-1.5 text-xs text-[#f5efe3]/60"><SealCheck aria-hidden weight="fill" className="size-3.5 text-[#e6c27a]" /> Official website</p>
        </div>
        <Globe aria-hidden weight="duotone" className="ml-auto size-6 shrink-0 text-[#e6c27a]/70" />
      </div>
    );
  };

  const bubbleQ = (q: string) => (
    <div className="ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-[#f5efe3] px-4 py-3 text-[0.9375rem] text-[#17233b]" style={{ animation: "fadeUp 0.4s ease-out both" }}>
      {q}
    </div>
  );
  const bubbleA = (text: string, extra: Extra | null, cursor = false) => (
    <div className="flex max-w-[96%] items-start gap-3" style={{ animation: "fadeUp 0.4s ease-out both" }}>
      <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-[#e6c27a] text-[#17233b]">
        <Sparkle aria-hidden weight="fill" className="size-4" />
      </span>
      <div className="min-w-0 flex-1 text-[0.9375rem] leading-relaxed text-[#f5efe3]/90">
        {text}
        {cursor && <span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 animate-pulse bg-[#e6c27a]" />}
        {extra && extraFor(extra)}
      </div>
    </div>
  );

  const live = TURNS[turn];
  return (
    <div ref={root} className="overflow-hidden rounded-2xl border border-[#17233b]/15 bg-[#17233b] shadow-[0_30px_60px_-30px_rgba(23,35,59,0.55)]" role="img" aria-label="An illustration of an AI assistant being asked three questions about a person, and answering each from their official website.">
      {/* header */}
      <div className="flex items-center gap-3 border-b border-white/10 px-5 py-3.5">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#e6c27a] text-[#17233b]">
          <Sparkle aria-hidden weight="fill" className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-medium text-[#f5efe3]">AI assistant</p>
          <p className="flex items-center gap-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-[#f5efe3]/55">
            <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-[#4ade80]/70" /><span className="relative inline-flex size-2 rounded-full bg-[#4ade80]" /></span>
            Illustration · placeholder person
          </p>
        </div>
        <div className="ml-auto flex gap-1.5" aria-hidden>
          <i className="size-2.5 rounded-full bg-[#e6c27a]/70" /><i className="size-2.5 rounded-full bg-[#e6c27a]/40" /><i className="size-2.5 rounded-full bg-[#e6c27a]/20" />
        </div>
      </div>

      {/* the conversation: fixed height, so the card is always full */}
      <div ref={scroller} className="flex h-[29rem] flex-col gap-5 overflow-y-hidden px-5 py-6 text-[#f5efe3] md:h-[32rem] md:px-7">
        {/* the assistant's opening line, always there, so the card is never empty */}
        <div className="flex max-w-[96%] items-start gap-3">
          <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-[#e6c27a] text-[#17233b]">
            <Sparkle aria-hidden weight="fill" className="size-4" />
          </span>
          <div className="min-w-0 flex-1 text-[0.9375rem] leading-relaxed text-[#f5efe3]/90">
            Hi. Ask me about anyone and I will answer from what is published about them. I trust official sources most.
            <div className="mt-3 flex flex-wrap gap-2">
              {["Who is Alex Morgan?", "What have they built?", "How can I get in touch?"].map((t) => (
                <span key={t} className="rounded-full border border-[#e6c27a]/40 px-3 py-1 text-xs text-[#e6c27a]">{t}</span>
              ))}
            </div>
          </div>
        </div>
        {TURNS.slice(0, finished).map((t) => (
          <div key={t.q} className="flex flex-col gap-4">
            {bubbleQ(t.q)}
            {bubbleA(t.a, t.extra)}
          </div>
        ))}
        {finished < TURNS.length && phase !== "idle" && phase !== "typing" && (
          <div className="flex flex-col gap-4">
            {bubbleQ(live.q)}
            {phase === "thinking" ? (
              <div className="flex items-start gap-3" aria-hidden>
                <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-[#e6c27a] text-[#17233b]"><Sparkle weight="fill" className="size-4" /></span>
                <span className="inline-flex items-center gap-1.5 py-2.5">
                  {[0, 1, 2].map((d) => <span key={d} className="size-2 animate-bounce rounded-full bg-[#e6c27a]" style={{ animationDelay: `${d * 140}ms` }} />)}
                </span>
              </div>
            ) : phase === "sent" ? null : (
              bubbleA(answer, phase === "done" ? live.extra : null, phase === "answering")
            )}
          </div>
        )}
      </div>

      {/* the input bar: the next question is typed here, then sent */}
      <div className="flex items-center gap-3 border-t border-white/10 px-5 py-4">
        <MagnifyingGlass aria-hidden weight="bold" className="size-5 shrink-0 text-[#f5efe3]/50" />
        <span className="min-h-5 flex-1 truncate text-sm text-[#f5efe3]">
          {typed ? (
            <>
              {typed}
              {phase === "typing" && <span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 animate-pulse bg-[#f5efe3]" />}
            </>
          ) : (
            <span className="text-[#f5efe3]/45">Ask anything about a person…</span>
          )}
        </span>
        <span className={`grid size-8 place-items-center rounded-full bg-[#e6c27a] text-[#17233b] transition-transform duration-300 ${phase === "typing" && typed.length > 8 ? "scale-110" : ""}`}>
          <ArrowUp aria-hidden weight="bold" className="size-4" />
        </span>
      </div>
      <p className="border-t border-white/10 bg-black/15 px-5 py-2.5 text-center font-mono text-[0.625rem] uppercase tracking-[0.14em] text-[#f5efe3]/55">
        Illustration. A placeholder name, not a real AI answer or a client result.
      </p>
    </div>
  );
}
