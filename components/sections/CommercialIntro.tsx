import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "../ui/Reveal";
import { artAlt } from "@/lib/altText";
import { wa } from "@/lib/site";

/* The two service introductions on the home page. They are separate sections, one for each kind of website, because the
   two are different work for different people: personal websites first, commercial websites after. Each has a short
   description, its list, and its own action. A sculpture stands on a midnight-blue panel beside each; the panel is the
   page's blue, set against the beige around it. Nothing else decorates them. */

const commercial = [
  "Business website strategy",
  "Website design",
  "Development",
  "Landing pages",
  "Website redesign",
  "Conversion-focused structure",
  "Technical SEO",
  "Ongoing maintenance",
];

function Panel({ src }: { src: string }) {
  const tags = [
    ["Clear offer", "left-[6%] top-[12%]"],
    ["Qualified enquiries", "right-[6%] top-[30%]"],
    ["Measured results", "left-[8%] top-[52%]"],
  ];
  return (
    <div aria-hidden className="relative min-h-[26rem] overflow-hidden bg-[radial-gradient(ellipse_at_50%_25%,#33496f,#17233b_72%)] lg:col-span-5 lg:min-h-[32rem]">
      {/* a red rule down the edge, so the panel reads as the page's blue and red together */}
      <span className="absolute inset-y-0 left-0 hidden w-1 bg-accent lg:block" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/art/myth/cloud-soft.webp" alt={artAlt("/art/myth/cloud-soft.webp")} aria-hidden loading="lazy" draggable={false} className="cloud-feather absolute inset-x-[-12%] bottom-[-8%] w-[124%] opacity-45" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={artAlt(src)}
        aria-hidden
        loading="lazy"
        draggable={false}
        className="jr-float absolute inset-x-0 bottom-0 mx-auto h-[86%] w-auto max-w-[92%] object-contain object-bottom drop-shadow-[0_18px_18px_rgba(0,0,0,0.5)]"
        style={{ "--fa": "6px" } as React.CSSProperties}
      />
      {tags.map(([t, pos]) => (
        <span key={t} className={`absolute ${pos} inline-flex items-center gap-2 rounded-full border border-[#e6c27a]/50 bg-[#17233b]/70 px-4 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-[#f5efe3] backdrop-blur-sm`}>
          <span className="size-1.5 rotate-45 bg-[#e6c27a]" />
          {t}
        </span>
      ))}
    </div>
  );
}

function List({ items, two = false }: { items: string[]; two?: boolean }) {
  return (
    <ul className={`mt-7 grid gap-x-8 gap-y-3 border-t border-[#17233b]/15 pt-6 text-[0.9375rem] text-ink/85 ${two ? "sm:grid-cols-2" : ""}`}>
      {items.map((it) => (
        <li key={it} className="flex items-start gap-2.5">
          <span aria-hidden className="mt-2 size-1.5 shrink-0 rotate-45 bg-accent" />
          {it}
        </li>
      ))}
    </ul>
  );
}

export function CommercialServices() {
  return (
    <section aria-labelledby="commercial-title" className="relative bg-tone py-24 md:py-32">
      <div className="container-ed">
        <Reveal>
          <article className="grid overflow-hidden rounded-2xl border border-[#17233b]/20 bg-white/70 lg:grid-cols-12">
            <div className="flex flex-col p-8 md:p-12 lg:col-span-7">
              <p className="font-mono text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-[#17233b]/70">Also</p>
              <h3 id="commercial-title" className="display mt-4 text-4xl leading-tight text-[#17233b] md:text-6xl">
                Commercial websites
              </h3>
              <p className="mt-5 max-w-xl text-lg leading-snug text-ink/80">
                For businesses that need a website that explains what they offer, builds trust and brings in qualified enquiries.
              </p>
              <List items={commercial} two />
              <div className="mt-9">
                <a href={wa.business} target="_blank" rel="noopener noreferrer" data-track="cta_click" data-track-label="Plan Your Business Website" className="inline-flex min-h-13 items-center gap-3 rounded-lg bg-[#17233b] px-7 text-[0.9375rem] font-medium text-[#f5efe3] transition-colors duration-300 hover:bg-[#2e4163]">
                  <span>Plan Your Business Website</span>
                  <ArrowRight aria-hidden weight="bold" className="size-5" />
                </a>
              </div>
            </div>
            <Panel src="/art/myth/thinker-laptop.webp" />
          </article>
        </Reveal>
      </div>
    </section>
  );
}
