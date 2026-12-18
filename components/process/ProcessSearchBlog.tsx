import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import { SEARCH_NOTE } from "@/lib/approach";
import { wa } from "@/lib/site";

/* The two services that sit beside a website: the groundwork for being found (SEO, GEO and AEO) and a blog. Written to match
   what the rest of the site says; nothing here promises a ranking, an index, a citation or a result. */

const BLOCKS = [
  {
    id: "search",
    eyebrow: "SEO, GEO and AEO",
    title: "The groundwork for being found.",
    intro: "Search engines and AI tools can only describe you well if your site is clear about who you are. We build that groundwork in, and keep it up to date.",
    items: ["Technical SEO, sitemap and metadata", "Structured data that says who you are and what you do", "Clear, quotable answers on the pages that matter", "Google Search Console and Bing Webmaster Tools set up", "Speed and accessibility checks before launch", "A short review of how you show up, after launch"],
    note: SEARCH_NOTE,
    cta: "Ask about search and AI visibility",
    href: wa.audit,
    tint: false,
  },
  {
    id: "blog",
    eyebrow: "Blog websites",
    title: "A place for your essays, talks and news.",
    intro: "A blog on a site you own, under your name, built so you can publish easily and so each piece can be found.",
    items: ["Essays and notes, set for easy reading", "Talks, interviews and press in one place", "A simple way to publish new pieces", "A structure search engines can follow", "Your voice and your design, not a template"],
    note: "",
    cta: "Plan your blog website",
    href: wa.personal,
    tint: true,
  },
];

export function ProcessSearchBlog() {
  return (
    <>
      {BLOCKS.map((b) => (
        <section key={b.id} id={b.id} aria-labelledby={`${b.id}-title`} className={`scroll-mt-24 border-t border-ink/10 py-20 text-ink md:py-28 ${b.tint ? "bg-tone" : "bg-paper"}`}>
          <div className="container-ed grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <p className="eyebrow text-accent">{b.eyebrow}</p>
              <h2 id={`${b.id}-title`} className="display mt-5 text-[clamp(2.3rem,4.4vw,4.25rem)]">{b.title}</h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">{b.intro}</p>
              <Button href={b.href} size="lg" className="mt-8">{b.cta}</Button>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
              <ul className="grid gap-3">
                {b.items.map((it, i) => (
                  <li key={it} className="flex items-center gap-4 border-b border-ink/10 pb-3 text-lg">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border border-accent/50 text-sm font-semibold text-accent">{i + 1}</span>
                    {it}
                  </li>
                ))}
              </ul>
              {b.note && <p className="mt-5 text-sm text-ink/60">{b.note}</p>}
            </Reveal>
          </div>
        </section>
      ))}
    </>
  );
}
