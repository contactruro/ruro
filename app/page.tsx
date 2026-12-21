import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus } from "@phosphor-icons/react/dist/ssr";
import { Playfair_Display, Jost, Newsreader } from "next/font/google";
import "./landing.css";
import { pageMeta } from "@/lib/seo";
import { Reveal } from "@/components/ui/Reveal";
import { GateButton } from "@/components/landing/GateButton";
import { Drift } from "@/components/landing/Drift";
import { LogoStrip } from "@/components/landing/LogoStrip";
import { WordReveal } from "@/components/landing/WordReveal";
import { CountUp } from "@/components/landing/CountUp";
import { waLink } from "@/lib/site";
import { projects, builtSites } from "@/lib/projects";
import { HomeIntro } from "@/components/sections/HomeIntro";
import { FinalCta } from "@/components/sections/FinalCta";
import { ApproachCards } from "@/components/landing/ApproachCards";
import { WorkScroller } from "@/components/landing/WorkScroller";
import { ServiceCards } from "@/components/landing/ServiceCards";
import { CurvedLoop, RatingCard, ReadyMeter, SourceStack, ThoughtLine } from "@/components/landing/Widgets";
import { ReviewMarquee, type Rating } from "@/components/landing/ReviewMarquee";
import { ScoreCard } from "@/components/landing/ScoreCard";
import { HeroCrowd } from "@/components/landing/HeroCrowd";
import type { Book } from "@/components/landing/Book";

/* The home page, written from the "RURO 2027" brief: one offer (bespoke websites), three outcomes (Attention, Leads,
   Visibility), results shown only with their evidence, how we work and one action. Every figure is from lib/projects.ts.
   The Greek art is supporting material. The earlier home page is kept outside the project in case a section is wanted back. */
export const metadata: Metadata = {
  ...pageMeta({
    title: "RURO | Website Design for Founders, Executives & Businesses in India",
    description:
      "RURO is a digital identity studio. We design, write, build and maintain personal and commercial websites, with the search and AI foundations, for founders, executives and businesses in India and worldwide.",
    path: "/",
  }),
  title: { absolute: "RURO | Website Design for Founders, Executives & Businesses in India" },
};

const START = waLink("Hi RURO, I'd like to start a project.");

/* Logos taken from the clients' own sites. The two recognitions were confirmed by the studio as held by clients. */
const CLIENTS = [
  { name: "Keshav Home Interiors", src: "/logos/keshav.png", tall: true },
  { name: "STAT6", src: "/logos/stat6.png", tall: true },
  { name: "Northbeam Infra", src: "/logos/northbeam.png", tall: true },
  { name: "X6", src: "/logos/x6.png", tall: true },
  { name: "Arcvale", src: "/logos/arcvale.png" },
  { name: "Steven Bennett", src: "/logos/steven.png", tall: true },
  { name: "indie." },
  { name: "Panda logo", src: "/logos/panda.png" },
  { name: "Swirl logo", src: "/logos/swirl.png" },
];

/* The marquee: the clients, with the two Forbes marks set apart from each other so they never sit side by side. */
const MARQUEE = [
  ...CLIENTS.slice(0, 4),
  { name: "Forbes", src: "/logos/forbes-black.svg" },
  ...CLIENTS.slice(4, 8),
  { name: "Forbes 30 Under 30", src: "/logos/forbes-30.png", tall: true },
  ...CLIENTS.slice(8),
];

/* The five-star ratings and each client's words, as confirmed by the studio. See ReviewMarquee for what may and may not go in here. */
const REVIEWS: Rating[] = [
  { who: "Interior design studio", logo: "/logos/keshav.png", service: "Commercial website", quote: "Our website was only six months old, but Aarupadaiyar found so many faults in it. He guided us on the best way to show our work, and even with so many visuals it now loads fast.", metrics: [["86", "Performance"], ["100", "SEO"], ["0.7 s", "Main content"]], source: "Google Lighthouse, desktop, one run" },
  { who: "Software and marketing studio", logo: "/logos/stat6.png", service: "Commercial website", quote: "What stood out was how well Aarupadaiyar understood the way people in the Gulf think. Our website was built around that, at half the price another agency quoted.", metrics: [["AED 7.9k", "We paid"], ["AED 15.9k", "Another quoted us"], ["50%", "We saved"]] },
  { who: "Engineering and construction company", logo: "/logos/northbeam.png", service: "Commercial website", quote: "Our work is hard to explain on a page. Now visitors watch a plant rise stage by stage as they scroll, and understand what we do before we say a word.", metrics: [["5", "Build stages"], ["4", "Capabilities"], ["1", "3D model"]], source: "Counted on the live site" },
  { who: "Cryptocurrency ecosystem", logo: "/logos/x6.png", service: "Launch website", quote: "We had a complex ecosystem to explain. Aarupadaiyar laid it out clearly, from the vision all the way to the roadmap.", metrics: [["6", "Topic pages"], ["4", "Pillars"], ["1", "3D coin"]], source: "Counted on the live site" },
  { who: "Steel door manufacturer", logo: "/logos/arcvale.png", service: "Product website", quote: "We sell fire doors, so that had to be the first thing people see. It is now. The door types are easy to find, and asking us for a quote takes no effort.", metrics: [["4", "Door types"], ["6", "Process steps"], ["120", "Minute fire rating"]], source: "Counted on the live site" },
  { who: "Tech investor", logo: "/logos/steven.png", service: "Personal website", quote: "Every line was written together with me. The words carry the whole design, and I have a private blog that only I manage.", metrics: [["97", "Performance"], ["100", "Accessibility"], ["100", "SEO"]], source: "Google Lighthouse, desktop, one run" },
  { who: "AI animation studio", word: "indie", service: "Studio website", quote: "Companies in Mumbai and New York quoted us about $10,800. Aarupadaiyar built our website for about $2,200, with a whole 3D city made just for us. We really loved it.", metrics: [["$2.2k", "We paid"], ["$10.8k", "Others quoted us"], ["80%", "We saved"]] },
];

/* The reference sites we study, shown as screenshots. Each card links to the site it shows. */
const STUDY = [
  { name: "Mobbin", href: "https://mobbin.com", img: "mobbin" },
  { name: "Siteinspire", href: "https://www.siteinspire.com", img: "siteinspire" },
  { name: "Wall of Portfolios", href: "https://www.wallofportfolios.in", img: "wallofportfolios" },
  { name: "React Bits", href: "https://reactbits.dev", img: "reactbits" },
  { name: "Magic UI", href: "https://magicui.design", img: "magicui" },
  { name: "Motion", href: "https://motion.dev", img: "motion" },
  { name: "Unicorn Studio", href: "https://unicorn.studio", img: "unicorn" },
  { name: "Motion Primitives", href: "https://motion-primitives.com", img: "motion-primitives" },
  { name: "Godly", href: "https://godly.website", img: "godly" },
  { name: "One Page Love", href: "https://onepagelove.com", img: "onepagelove" },
  { name: "Portfoliofy", href: "https://portfoliofy.io", img: "portfoliofy" },
];

/* The books: the same sites as the Projects page, in the same order. Case studies carry the problem and what we did;
   the other sites carry only what each site says about itself. */
const BOOK_ORDER = ["stat6-erp", "x6", "indie-studio", "northbeam-infra", "stat6-gulf", "keshav-home-interiors", "arcvale", "steven-bennett"];
const BOOKS: Book[] = BOOK_ORDER.flatMap<Book>((slug) => {
  const p = projects.find((x) => x.slug === slug);
  if (p) {
    return [{ slug, name: p.name, kind: p.kind, domain: p.domain, url: p.url, image: p.image, imageAlt: p.imageAlt,
      front: [{ label: "The problem", text: p.problem }, { label: "How we solved it", text: p.solved }],
      backTitle: "What we delivered", back: p.delivered.slice(0, 6), note: `${p.role}. ${p.timeline}.` }];
  }
  const b = builtSites.find((x) => x.slug === slug);
  return b ? [{ slug, name: b.name, kind: b.kind, domain: b.domain, url: b.url, image: b.image, imageAlt: b.imageAlt,
    front: [{ label: "About", text: b.about }], backTitle: "What the site shows", back: [b.shows] }] : [];
});

/* Small app-style tiles used inline in the SEO headline. Each logo moves the way its product does while it works;
   the motion is our own CSS, in the .lp-tile rules. */
const TILE_SRC = { google: "google-color", chatgpt: "openai", claude: "claude-color", gemini: "gemini-color" } as const;
function Tile({ kind }: { kind: keyof typeof TILE_SRC }) {
  return (
    <span className={`lp-tile is-${kind}`} aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/logos/ai/${TILE_SRC[kind]}.svg`} alt="" width={24} height={24} draggable={false} />
      {/* Google's four dots, which take turns with the G */}
      {kind === "google" && <span className="lp-dots"><i /><i /><i /><i /></span>}
    </span>
  );
}

const OUTCOMES = [
  { id: "attention", n: "01", name: "Attention", line: "Make the right people notice.", pics: ["keshav-home-interiors", "arcvale", "x6"] },
  { id: "leads", n: "02", name: "Leads", line: "Turn attention into opportunities.", pics: ["stat6-gulf", "northbeam-infra", "erp-stat6"] },
  { id: "visibility", n: "03", name: "Visibility", line: "Be discoverable where people search.", pics: ["steven-bennett", "indie-studio", "keshav-home-interiors"] },
];

const ATTENTION = [
  ["Distinctive design", "A website that looks like you, not like a template."],
  ["Clear positioning", "One sentence a stranger can repeat after ten seconds."],
  ["Strong first impressions", "The first screen decides whether people keep reading."],
  ["Brand consistency", "The same voice, colours and care on every page."],
  ["Professional storytelling", "Your background and work told in order, in your own words."],
  ["Relevant visual identity", "Type, colour and imagery chosen for your audience."],
  ["Effective content hierarchy", "The most important thing is always the easiest to see."],
];

const LEADS = [
  ["Conversion focused layouts", "Pages arranged around the action you want."],
  ["Clear service pages", "Each offer explained in plain words, on its own page."],
  ["Strategic landing pages", "A focused page for each campaign or audience."],
  ["Enquiry forms", "Short, clear and delivered straight to you."],
  ["Calls to action", "One obvious next step, repeated where it helps."],
  ["Customer journeys", "The path from first visit to first conversation, mapped."],
  ["Trust signals", "Proof placed where a visitor is deciding."],
  ["Lead generation foundations", "Tracking and structure so enquiries can be counted."],
];

const REASONS = [
  ["One clear action on each page", "so a visitor is never left guessing what to do next."],
  ["Service pages written around real questions", "so people find the answer they came for."],
  ["Proof placed beside the action", "so a visitor can check you out at the moment they decide."],
  ["An enquiry route with the fewest steps", "so interest is not lost along the way."],
];

const VISIBILITY = [
  { head: "Technical foundations", items: ["Technical SEO", "XML sitemap", "Robots.txt", "Page metadata", "Canonical URLs"] },
  { head: "Content and structure", items: ["Structured data", "Internal linking", "Search friendly content"] },
  { head: "Search platforms", items: ["Google Search Console", "Bing Webmaster Tools", "GEO and AEO foundations", "AI search discoverability"] },
];

const PROOF = [
  {
    value: <CountUp to={100} />,
    red: true,
    metric: "SEO score, Lighthouse",
    rows: [
      ["Starting value", "Not recorded"],
      ["Final value", "100"],
      ["Period", "One run, 18 December 2026"],
      ["Source", "Google Lighthouse 13, desktop, run by RURO"],
      ["Attribution", "Technical search checks on the live site (stevenbennett.in), shown with permission. Not rankings, traffic or revenue."],
    ],
  },
  {
    value: <CountUp to={97} />,
    metric: "Performance score, desktop",
    rows: [
      ["Starting value", "Not recorded"],
      ["Final value", "97"],
      ["Period", "One run, 18 December 2026"],
      ["Source", "Google Lighthouse 13, desktop, run by RURO"],
      ["Attribution", "Loading speed of the live site (stevenbennett.in), shown with permission. Not visitor numbers or revenue."],
    ],
  },
  {
    value: <CountUp to={0.7} decimals={1} suffix=" s" />,
    red: true,
    metric: "Main content visible",
    rows: [
      ["Starting value", "Not recorded"],
      ["Final value", "0.7 seconds"],
      ["Period", "One run, 18 December 2026"],
      ["Source", "Google Lighthouse 13, largest contentful paint, desktop"],
      ["Attribution", "Live site (keshavhome.in). Describes that run, not every visitor. The same run scored 86 for performance overall."],
    ],
  },
];

const AI_FIELDS = [
  ["Exact query", "The words typed, unedited."],
  ["Platform", "ChatGPT Search, Google Gemini or Anthropic Claude."],
  ["Date and country", "Answers change by day and by place."],
  ["Did the person or business appear", "Named in the answer, or not."],
  ["Was the website cited", "Linked as a source, or not."],
  ["Evidence", "A saved screenshot of the answer."],
  ["Repeat observations", "Run again, to see whether it holds."],
];

/* The four services, set as cards. Everything here is taken from what the site already says; no result is promised. */
const SERVICES = [
  { n: "I", head: "Personal websites", what: "Built around one person. Your story, in your words.", items: ["Your story, written with you", "A design made only for you", "Built so you can edit it", "Live at your own address"], art: "thinker-laptop", href: "/process#personal" },
  { n: "II", head: "Commercial websites", what: "Built around a business. A clear offer and more enquiries.", items: ["Lead generation structure", "Enquiry forms and clear calls to action", "Conversion focused layouts", "Analytics and conversion tracking"], art: "hermes-doctor", href: "/process#commercial" },
  { n: "III", head: "SEO, GEO and AEO", what: "The groundwork that helps search engines and AI tools understand who you are.", items: ["Technical SEO, sitemap and metadata", "Structured data", "Google Search Console and Bing Webmaster Tools", "Foundations, not ranking promises"], art: "vr-statue", href: "/process#search" },
  { n: "IV", head: "Blog websites", what: "A place for your essays, talks and news, on a site you own.", items: ["Essays and notes, under your name", "Talks and interviews in one place", "Easy to publish to", "Search friendly structure"], art: "reader", href: "/process#blog" },
];

const INCLUDED = [
  { head: "Strategy and positioning", what: "The thinking that comes before any design.", items: ["Website strategy", "Brand and audience research", "Positioning", "Content strategy", "Information architecture"] },
  { head: "Design and experience", what: "A site that looks and feels like you.", items: ["UI and UX design", "Bespoke visual design", "Responsive layouts", "Typography and visual identity", "User journeys"] },
  { head: "Development", what: "Built to be fast, accessible and easy to look after.", items: ["Custom development", "Landing pages", "CMS where required", "Responsive build", "Performance", "Accessibility"] },
  { head: "Search and discoverability", what: "The groundwork that lets search engines and AI tools understand you.", items: ["Technical SEO", "Metadata", "Sitemaps", "Structured data", "Google Search Console", "Bing Webmaster Tools", "GEO and AEO foundations", "Search monitoring"] },
  { head: "Conversion and growth", what: "So visitors can become enquiries, and you can see it happen.", items: ["Lead generation structure", "Enquiry forms", "Conversion optimisation", "Analytics", "Conversion tracking", "Performance improvements"] },
  { head: "Maintenance and stewardship", what: "The site stays current after launch.", items: ["Website updates", "Technical maintenance", "Content updates", "Monitoring", "Ongoing optimisation"] },
];

/* The landing page's display face: Playfair Display, a high-contrast editorial serif with an elegant italic. Inter stays for text. */
const display = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], weight: ["500", "600", "700", "800"], variable: "--font-lp-display", display: "swap" });

/* The hero's own face: Jost, an elegant geometric sans that sits well beside logos of every kind. */
const serif = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-lp-serif", display: "swap" });
const hero = Jost({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-lp-hero", display: "swap" });

export default function Home() {
  return (
    <div className={`lp-root ${display.variable} ${hero.variable} ${serif.variable}`}>
      {/* 1. HERO: the offer, understood in five seconds */}
      <HeroCrowd>
        <Drift mode="hero" className="lpx-copy">
          <p className="rise-in lpx-badge" style={{ "--d": "0.05s" } as React.CSSProperties}>
            <i aria-hidden />
            Websites for attention, leads and visibility
          </p>
          <h1 id="lp-title" className="lp-display lpx-title rise-in" style={{ "--d": "0.15s" } as React.CSSProperties}>
            We build websites that get attention, <em>attract clients</em> and bring revenue.
          </h1>
          <p className="rise-in lpx-sub" style={{ "--d": "0.45s" } as React.CSSProperties}>
            RURO designs and develops bespoke websites for founders, executives and businesses. We combine strategy, design and search visibility to create websites that represent your value and help turn attention into opportunity.
          </p>
          <div className="rise-in lpx-actions" style={{ "--d": "0.6s" } as React.CSSProperties}>
            <GateButton href={START} label="Start a Project" track="Landing hero: start a project" />
            <a href="#approach" className="lpx-link">
              Explore Our Approach
              <ArrowRight aria-hidden weight="bold" className="size-4" />
            </a>
          </div>
          <p className="rise-in lpx-recog" style={{ "--d": "0.75s" } as React.CSSProperties}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logos/forbes.svg" alt="Forbes" width={200} height={54} />
            <span>30 Under 30</span>
            <i aria-hidden />
            <span>Business Leader 40 Under 40</span>
          </p>
        </Drift>
      </HeroCrowd>

      {/* 2. CREDIBILITY: recognition and the clients, in one quiet band */}
      <LogoStrip
        label="Our clients include"
        logos={MARQUEE}
        lead={
          <p className="lp-recognition">
            <span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logos/forbes.svg" alt="Forbes" width={200} height={54} />
              30 Under 30
            </span>
            <span>Business Leader 40 Under 40</span>
          </p>
        }
      />

      {/* 3. THE IDEA: one offer, three outcomes */}
      <section aria-labelledby="lp-idea" className="lp-section lp-white">
        <div className="lp-wrap">
          <h2 id="lp-idea" className="sr-only">What RURO builds</h2>
          <WordReveal
            className="lp-display max-w-[28ch] text-4xl md:text-6xl"
            text="Every website we build is designed around three outcomes: the right people notice you, they take action, and they can find you."
          />
          <nav aria-label="The three outcomes" className="lp-index mt-16 md:mt-24">
            {OUTCOMES.map((o) => (
              <a key={o.id} href={`#${o.id}`}>
                <b>{o.n}</b>
                <span className="name lp-display">{o.name}</span>
                <span className="line">{o.line}</span>
                <span className="pop" aria-hidden>
                  {o.pics.map((pic) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={pic} src={`/projects/${pic}.jpg`} alt="" loading="lazy" />
                  ))}
                </span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* 3a. OUR WORK: project cards, each with a notched corner holding the link to the live site */}
      <section aria-labelledby="lp-books" className="lp-section lp-white lp-work">
        <div className="lp-wrap">
          <h2 id="lp-books" className="lp-display lp-books-title">
            Our work, <em>in the wild.</em>
            <span>Real sites we have built. Open one to see it live.</span>
          </h2>
          <WorkScroller
            items={BOOKS.map((b) => ({ slug: b.slug, name: b.name, kind: b.kind, domain: b.domain, url: b.url, image: `/projects/card/${b.slug}.jpg`, imageAlt: b.imageAlt, text: b.front[0].text, role: b.note?.split(".")[0] }))}
          />
          <p className="lpw-more">
            <Link href="/projects" className="lpx-link">
              See all projects
              <ArrowRight aria-hidden weight="bold" className="size-4" />
            </Link>
          </p>
        </div>
      </section>

      {/* 3a2. REVIEWS: the rating each client gave */}
      <section id="reviews" aria-labelledby="lp-reviews" className="lp-section lp-white lpv">
        <div className="lp-wrap">
          <h2 id="lp-reviews" className="lp-display lpv-title">
            Rated five stars <em>by our clients.</em>
          </h2>
        </div>
        <ReviewMarquee items={REVIEWS} />
      </section>

      {/* 3b. BEYOND PIXELS: what we study, as tilted screenshots around one line */}
      <section aria-labelledby="lp-beyond" className="lp-beyond">
        <h2 id="lp-beyond" className="lp-display lp-beyond-title">
          Beyond pixels, <em>we study the best.</em>
          <span>The galleries, libraries and motion studios that shape how we design.</span>
        </h2>
        <ul className="lp-beyond-cards">
          {STUDY.map((c, i) => (
            <li key={c.name} className={`c${i + 1}`}>
              <Drift speed={[0.3, 0.26, 0.34, 0.22, 0.3, 0.28, 0.3, 0.24, 0.32, 0.26, 0.3][i % 11]} side={([0, -1, -1, -1, -1, 0, 0, 1, 1, 1, 1] as const)[i % 11]}>
              <span className="lp-beyond-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/inspiration/${c.img}.webp`} alt={`Screenshot of ${c.name}`} width={880} height={550} loading="lazy" draggable={false} />
              </span>
              </Drift>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. ATTENTION: a moving line of words, the sculpture with a quick self-rating, then the seven qualities */}
      <section id="attention" aria-labelledby="lp-attention" className="lp-section lp-white relative overflow-hidden">
        <CurvedLoop text="Be noticed ✦ Be remembered ✦ Be understood ✦" />
        <div className="lp-wrap">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-24">
            <div>
              <Reveal>
                <p className="lp-eyebrow" style={{ color: "var(--lp-burgundy)" }}>01 · Attention</p>
                <h2 id="lp-attention" className="lp-display mt-5 max-w-[14ch] text-5xl md:text-7xl">
                  Make the right people <em>notice.</em>
                </h2>
                <p className="lp-lead mt-6">
                  People look you up before they meet you, hire you or buy from you. We design the website that meets them: clear about who you are, and unmistakably yours.
                </p>
              </Reveal>
              <div className="mt-10">
                <RatingCard />
              </div>
            </div>
            <div aria-hidden className="relative hidden lg:flex lg:items-center lg:justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/art/myth/athena.webp" alt="" width={549} height={976} loading="lazy" draggable={false} className="h-[40rem] w-auto max-w-none select-none" />
            </div>
          </div>
          <ul className="lpz-cards">
            {ATTENTION.map(([t, d], i) => (
              <li key={t}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <h3 className="lp-display">{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. LEADS: a checklist meter the visitor fills in, then the commercial reasoning */}
      <section id="leads" aria-labelledby="lp-leads" className="lp-section lp-white relative overflow-hidden">
        <div className="lp-wrap">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
            <Reveal>
              <p className="lp-eyebrow" style={{ color: "var(--lp-burgundy)" }}>02 · Leads</p>
              <h2 id="lp-leads" className="lp-display mt-5 max-w-[13ch] text-5xl md:text-7xl">
                Turn attention into <em>opportunities.</em>
              </h2>
              <p className="lp-lead mt-6">Attention only matters if visitors know what to do with it. We build structure, messaging and calls to action that move a visitor towards a conversation with you.</p>
              <div aria-hidden className="lp-scales mt-10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/art/myth/scales.webp" alt="" width={362} height={468} loading="lazy" draggable={false} />
              </div>
            </Reveal>
            <ReadyMeter items={LEADS} />
          </div>

          <div className="mt-20 grid gap-6 lg:grid-cols-[1fr_1.6fr]">
            <h3 className="lp-display text-3xl md:text-4xl">The commercial reasoning behind the choices.</h3>
            <dl>
              {REASONS.map(([d, w]) => (
                <div key={d} className="grid gap-1 border-t border-[rgb(37_37_33/0.2)] py-5 md:grid-cols-[1fr_1fr] md:gap-8">
                  <dt className="font-semibold">{d}</dt>
                  <dd style={{ color: "#55524b" }}>{w}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 6. VISIBILITY: how an answer gets written, what it reads, and one measured report */}
      <section id="visibility" aria-labelledby="lp-visibility" className="lp-section lp-white relative overflow-hidden">
        <div className="lp-wrap">
          <Reveal>
            <p className="lp-eyebrow" style={{ color: "var(--lp-burgundy)" }}>03 · Visibility</p>
            <h2 id="lp-visibility" className="lp-display mt-5 max-w-[15ch] text-5xl md:text-7xl">
              Be discoverable where people <em>search.</em>
            </h2>
            <p className="lp-lead mt-6">The technical and content groundwork that helps search engines, and the AI tools people now ask, understand who you are and what you offer.</p>
          </Reveal>

          <div className="lpz-vis">
            <ThoughtLine />
            <SourceStack sources={VISIBILITY} />
            <ScoreCard
              site="stevenbennett.in"
              scores={[{ label: "Performance", value: 97 }, { label: "Accessibility", value: 100 }, { label: "Best practices", value: 100 }, { label: "SEO", value: 100 }]}
              footer="Measured by Google Lighthouse on 18 December 2026. Largest contentful paint 1.1 s."
            />
          </div>

          <p className="mt-14 max-w-[44rem] border-l-2 pl-5 text-lg" style={{ borderColor: "var(--lp-burgundy)" }}>
            These are foundations for discoverability, not guarantees. No one can promise a ranking, a Knowledge Panel, an AI Overview or a citation in an AI answer, and we do not.
          </p>
        </div>
      </section>

      {/* 6b. SEO: found on Google and in AI answers */}
      <section aria-labelledby="lp-seo" className="lp-section lp-white lp-seo">
        <div className="lp-wrap">
          <h2 id="lp-seo" className="lp-seo-title">
            Make your site easy to find on <span className="lp-nb"><Tile kind="google" /> Google,</span> <span className="lp-nb"><Tile kind="chatgpt" /> ChatGPT,</span> <span className="lp-nb"><Tile kind="gemini" /> Gemini,</span> <span className="lp-nb"><Tile kind="claude" /> Claude</span> and every AI answer
          </h2>
          <p className="lp-seo-sub">
            We build every site so search engines and AI assistants can read it, understand it and quote it: clear structure, fast pages, real content and the markup they look for. We can promise the work, not a ranking or a citation. Nobody can.
          </p>
          <GateButton href={waLink("Hi RURO, I'd like help getting found on Google and AI answers.")} label="Ask about SEO" track="Landing SEO: ask about seo" />
        </div>
      </section>

      {/* 6c. WHY A PERSONAL WEBSITE: the home page's own introduction, kept */}
      <HomeIntro />

      {/* 7. RESULTS: numbers only with their evidence */}
      <section id="results" aria-labelledby="lp-results" className="lp-section lp-white lp-results">
        <div className="lp-wrap">
          <Reveal>
            <p className="lp-eyebrow" style={{ color: "var(--lp-burgundy)" }}>Results</p>
            <h2 id="lp-results" className="lp-display mt-5 max-w-[16ch] text-5xl md:text-7xl">
              Results that go beyond the <em>website.</em>
            </h2>
            <p className="lp-lead mt-6">
              We report a result the way it was measured: where it started, where it ended, over what period, from which source, and what the website can honestly be credited with. Where a number is not verified, we say what we delivered instead.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-4 md:grid-cols-2">
            <Reveal>
              <article className="lp-rcard h-full rounded-3xl p-7">
                <span className="lp-chip">Attention · qualitative</span>
                <h3 className="lp-display mt-4 text-3xl">What we deliver, and what we watch.</h3>
                <p className="mt-3">
                  Improved brand presentation, stronger professional positioning and a more consistent digital identity are delivered with every site. Visitor engagement is reported from the client's own analytics when they share it. We publish no engagement figures yet.
                </p>
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <article className="lp-rcard h-full rounded-3xl p-7">
                <span className="lp-chip">Leads · no verified figures yet</span>
                <h3 className="lp-display mt-4 text-3xl">Enquiries and revenue, from your own records.</h3>
                <p className="mt-3">
                  Qualified enquiries, conversion changes, enquiry quality and revenue from website generated opportunities are reported only from the client's own enquiry and sales records, with their permission. We have published none yet.
                </p>
              </article>
            </Reveal>
          </div>

          <p className="lp-eyebrow mt-16" style={{ color: "var(--lp-charcoal)" }}>Visibility and technical foundations · verified</p>
          <div className="lp-proof mt-5">
            {PROOF.map((p) => (
              <Reveal key={p.metric}>
                <article>
                  <p className={`num ${p.red ? "red" : ""}`}>{p.value}</p>
                  <h3 className="mt-3 text-lg font-semibold">{p.metric}</h3>
                  <dl>
                    {p.rows.map(([k, v]) => (
                      <div key={k} className="contents">
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="lp-reports">
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/proof/lighthouse-steven.webp" alt="Lighthouse report for stevenbennett.in: performance 97, accessibility 100, best practices 100, SEO 100" width={1100} height={150} loading="lazy" />
              <figcaption>stevenbennett.in · Lighthouse report, desktop, 18 December 2026</figcaption>
            </figure>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/proof/lighthouse-keshav.webp" alt="Lighthouse report for keshavhome.in: performance 86, accessibility 85, best practices 100, SEO 100" width={1100} height={150} loading="lazy" />
              <figcaption>keshavhome.in · Lighthouse report, desktop, 18 December 2026 (unedited)</figcaption>
            </figure>
          </div>

          <div className="mt-20 grid gap-10 lg:grid-cols-[1fr_1.3fr]">
            <Reveal>
              <h3 className="lp-display text-4xl md:text-5xl">How we test AI visibility.</h3>
              <p className="lp-lead mt-4">
                We test exact queries on ChatGPT Search, Google Gemini and Anthropic Claude, and keep a dated record of every one. No placement in an AI answer is promised, and we have no AI mention or citation results to publish yet.
              </p>
            </Reveal>
            <dl className="border-t border-black/20">
              {AI_FIELDS.map(([k, v], i) => (
                <div key={k} className="grid grid-cols-[2rem_1fr] gap-x-3 border-b border-black/20 py-4 md:grid-cols-[2rem_1fr_1fr]">
                  <span className="text-xs font-semibold" style={{ color: "var(--lp-burgundy)" }}>{String(i + 1).padStart(2, "0")}</span>
                  <dt className="font-semibold">{k}</dt>
                  <dd className="col-start-2 text-[0.95rem] md:col-start-auto">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 9. WHAT IS INCLUDED: six areas, expandable */}
      <section id="included" aria-labelledby="lp-included" className="lps sparkle">
        <div className="lp-wrap relative z-10">
          <Reveal className="lps-head">
            <div>
              <p className="lp-eyebrow" style={{ color: "#e6c27a" }}>Our services</p>
              <h2 id="lp-included" className="lp-display mt-5 text-5xl md:text-7xl">Everything your website needs to work <em>harder.</em></h2>
            </div>
            <p className="lps-intro">From strategy and design to development, search foundations and ongoing improvements, RURO builds websites around what you want to achieve.</p>
          </Reveal>
          <ServiceCards items={SERVICES} />
        </div>
      </section>

      {/* 8. APPROACH: the home page's two doors, unchanged */}
      <div id="approach">
        <ApproachCards />
      </div>

      {/* 10. THE ASK */}
      <div id="start">
        <FinalCta />
      </div>
    </div>
  );
}
