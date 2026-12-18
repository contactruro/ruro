import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { COMMERCIAL_STEPS, PERSONAL_STEPS, SEARCH_NOTE, type Step } from "@/lib/approach";

/* The landing page's version of "two kinds of website": two cards, each with text on the left and its sculpture in an arched
   window on the right, so nothing overlaps. The steps are the same ones the rest of the site uses. */

function Card({ tag, title, line, steps, href, cta, art, id }: { tag: string; title: string; line: string; steps: Step[]; href: string; cta: string; art: string; id: string }) {
  return (
    <article className="lpa-card" id={id}>
      <div className="lpa-text">
        <p className="lpa-tag">{tag}</p>
        <h3 className="lp-display">{title}</h3>
        <p className="lpa-line">{line}</p>
        <ol>
          {steps.map((s) => (
            <li key={s.n}>
              <span>{s.n}</span>
              {s.title}
            </li>
          ))}
        </ol>
        <Link href={href} className="lpa-btn" data-track="cta_click" data-track-label={cta}>
          {cta}
          <ArrowRight aria-hidden weight="bold" className="size-4" />
        </Link>
      </div>
      <div aria-hidden className="lpa-arch">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/art/myth/cloud-soft.webp" alt="" loading="lazy" draggable={false} className="lpa-cloud" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/art/myth/${art}.webp`} alt="" loading="lazy" draggable={false} className="lpa-fig jr-float" />
      </div>
    </article>
  );
}

export function ApproachCards() {
  return (
    <section aria-labelledby="lp-approach" className="lp-section lp-white lpa">
      <div className="lp-wrap">
        <div className="lpa-head">
          <p className="lp-eyebrow" style={{ color: "var(--lp-burgundy)" }}>How we work</p>
          <h2 id="lp-approach" className="lp-display mt-5 text-5xl md:text-7xl">
            Two kinds of website. <em>Two ways of working.</em>
          </h2>
        </div>
        <div className="lpa-grid">
          <Card id="personal" tag="Our main work" title="Personal websites" line="Built around one person. Your story, in your words." steps={PERSONAL_STEPS} href="/process#personal" cta="Explore the personal approach" art="reader" />
          <Card id="commercial" tag="Also" title="Commercial websites" line="Built around a business. A clear offer and more enquiries." steps={COMMERCIAL_STEPS} href="/process#commercial" cta="Explore the commercial approach" art="thinker-laptop" />
        </div>
        <p className="lpa-note">{SEARCH_NOTE}</p>
      </div>
    </section>
  );
}
