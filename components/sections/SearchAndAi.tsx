import { Reveal } from "../ui/Reveal";
import { AiChatDemo } from "./AiChatDemo";

/* The practical search and AI work, listed plainly. Each line says what it is. It makes no promise about rankings,
   Knowledge Panels, AI Overviews or AI citations, and says so. */

const ITEMS = [
  { t: "Google Search Console", d: "Set up and verified, so you can see how Google reads your site." },
  { t: "Bing Webmaster Tools", d: "Set up and verified, for Bing and the tools that use it." },
  { t: "Technical SEO", d: "Fast pages, clean markup, sensible titles and links." },
  { t: "Structured data", d: "Code that tells search engines who you are and what the page is about." },
  { t: "Indexing and sitemap", d: "A sitemap submitted, and pages checked so they can be found." },
  { t: "SEO", d: "Clear content written around what people actually search for." },
  { t: "GEO", d: "Content that AI tools can read, understand and describe accurately." },
  { t: "AEO", d: "Plain, direct answers to the questions your clients ask." },
  { t: "Search visibility monitoring", d: "We keep checking how you appear, and fix what we find." },
];

export function SearchAndAi() {
  return (
    <section aria-labelledby="search-title" className="relative border-t border-ink/10 bg-paper-deep/40 py-24 md:py-36">
      <div className="container-ed grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow text-accent">Search and AI</p>
          <h2 id="search-title" className="display mt-5 text-[clamp(2.5rem,5vw,4.6rem)] leading-[1.02]">
            Easy for search and AI to <span className="hl">read.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/70">
            Every website we build is set up so search engines and AI tools can find it and understand it. This is the work included.
          </p>
          <p className="mt-8 max-w-md border-l-2 border-accent/60 pl-5 text-[0.9375rem] leading-relaxed text-ink/65">
            We improve how clearly your site can be read. We do not promise rankings, Knowledge Panels, AI Overviews or AI citations, and no honest studio can.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <AiChatDemo />
        </Reveal>

        <ul className="grid gap-px overflow-hidden rounded-2xl border border-ink/12 bg-ink/12 sm:grid-cols-2 lg:col-span-12 lg:grid-cols-3">
          {ITEMS.map((it, i) => (
            <li key={it.t} className={`bg-paper p-6 md:p-7 `}>
              <Reveal delay={0.04 * (i % 4)}>
                <h3 className="display text-2xl md:text-[1.7rem]">{it.t}</h3>
                <p className="mt-2 text-[0.9375rem] leading-snug text-ink/70">{it.d}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
