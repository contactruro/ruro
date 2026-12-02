import { ArrowRight, Check, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { MaskLines, Reveal } from "../ui/Reveal";
import { wa, whatsapp } from "@/lib/site";

/* The close, shared by every page, and the most important section on the site: it is where a visitor becomes an enquiry.

   Each kind of page has its own painting, and each painting is extended across the whole section with its own sky, ground or
   paper colour, so the words stand inside one picture rather than beside it. Dark paintings carry cream text; the cream ones
   carry deep-blue text. The art is shown at or below its own pixel size, so it stays sharp.

   Every action opens a WhatsApp chat with the first message already written. There is no form. */

type Look = { src: string; tone: "dark" | "light"; pos?: string };

const LOOKS: Record<string, Look> = {
  home: { src: "athena-wide", tone: "dark" },
  process: { src: "angel-beach", tone: "dark" },
  services: { src: "perseus", tone: "dark" },
  about: { src: "pegasus", tone: "dark" },
  work: { src: "flame-dancer", tone: "light" },
  journal: { src: "helm-flames", tone: "light" },
  study: { src: "plume-warrior", tone: "light" },
  sample: { src: "athena-wide", tone: "dark" },
};

const POINTS = ["We read every message ourselves", "No form to fill in", "Reply in your own time"];

export function FinalCta({ variant }: { variant?: string }) {
  const look = LOOKS[variant ?? "home"] ?? LOOKS.home;
  const dark = look.tone === "dark";
  return (
    <section aria-labelledby="cta-title" className={`relative isolate min-h-[44rem] overflow-hidden md:min-h-[48rem] ${dark ? "bg-[#0b1426] text-[#f5efe3]" : "bg-[#eee5d0] text-[#17233b]"}`}>
      {/* the whole section is the painting */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/art/cta/${look.src}.webp`} alt="" aria-hidden loading="lazy" draggable={false} className="pointer-events-none absolute inset-0 -z-10 size-full select-none object-cover [object-position:100%_50%]" />
      {/* on a phone the figure sits behind the words, so the painting is held back */}
      <div aria-hidden className={`pointer-events-none absolute inset-0 -z-10 lg:hidden ${dark ? "bg-[#0b1426]/55" : "bg-[#eee5d0]/70"}`} />

      <div className="container-ed relative z-10 flex min-h-[inherit] flex-col justify-center py-24 md:py-28 lg:pr-[42%]">
        <p className={`eyebrow ${dark ? "text-[#e6c27a]" : "text-accent"}`}>Start a project</p>
        <h2 id="cta-title" className="display mt-6 max-w-3xl text-[clamp(2.8rem,6vw,6rem)] leading-[1]">
          <MaskLines lines={["Ready to build", <span key="b" className={dark ? "hl-on-dark" : "hl"}>your website?</span>]} />
        </h2>
        <Reveal className="mt-6 max-w-lg">
          <p className={`text-lg leading-relaxed md:text-xl ${dark ? "text-[#f5efe3]/85" : "text-[#17233b]/80"}`}>Message us on WhatsApp, tell us about you and what you need, and we will take it from there.</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
          <a
            href={wa.personal}
            target="_blank"
            rel="noopener noreferrer"
            data-track="cta_click"
            data-track-label="Chat on WhatsApp"
            className={`group inline-flex min-h-14 items-center justify-center gap-3 rounded-lg px-7 text-base font-semibold shadow-[0_18px_36px_-16px_rgba(0,0,0,0.6)] transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] ${dark ? "bg-[#f5efe3] text-[#17233b] hover:bg-white" : "bg-[#17233b] text-[#f5efe3] hover:bg-[#2e4163]"}`}
          >
            <WhatsappLogo aria-hidden weight="fill" className={`size-6 shrink-0 ${dark ? "text-[#1fa855]" : "text-[#25d366]"}`} />
            <span>Chat on WhatsApp</span>
            <ArrowRight aria-hidden weight="bold" className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href={wa.audit}
            target="_blank"
            rel="noopener noreferrer"
            data-track="cta_click"
            data-track-label="Review my online presence"
            className={`inline-flex min-h-14 items-center justify-center rounded-lg px-7 text-base font-medium ring-1 transition-colors duration-300 ${dark ? "text-[#f5efe3] ring-[#f5efe3]/50 hover:bg-[#f5efe3] hover:text-[#17233b]" : "text-[#17233b] ring-[#17233b]/45 hover:bg-[#17233b] hover:text-[#f5efe3]"}`}
          >
            Review my online presence
          </a>
        </Reveal>

        <Reveal delay={0.18} className="mt-6">
          <p className={`font-mono text-xs uppercase tracking-[0.16em] ${dark ? "text-[#e6c27a]" : "text-accent"}`}>{whatsapp.display} · WhatsApp</p>
          <ul className={`mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm ${dark ? "text-[#f5efe3]/80" : "text-[#17233b]/75"}`}>
            {POINTS.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Check aria-hidden weight="bold" className={`size-4 ${dark ? "text-[#e6c27a]" : "text-accent"}`} />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
