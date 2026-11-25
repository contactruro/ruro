import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { ProjectFrame } from "@/components/ProjectCard";
import type { BuiltSite } from "@/lib/projects";

/* A site RURO built that is listed in the same way as the case studies: the preview on one side (the side alternates), and
   on the other its number, name, two short blocks and a button to the live site. There is no case study to open, so there is
   one button, not two. The two blocks restate only what the site says about itself and shows. */
export function BuiltSiteRow({ s, index }: { s: BuiltSite; index: number }) {
  const flip = index % 2 === 1;
  return (
    <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
      <a
        href={s.url}
        target="_blank"
        rel="noopener noreferrer nofollow"
        data-track="project_visit"
        data-track-slug={s.slug}
        aria-label={`Visit ${s.name}, ${s.domain} (opens in a new tab)`}
        className={`group block focus-visible:outline-offset-4 lg:col-span-7 ${flip ? "lg:order-2" : ""}`}
      >
        <ProjectFrame p={s} captured="November 2026" />
      </a>

      <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <p className="font-mono text-xs tabular-nums text-ink/65">
          {String(index + 1).padStart(2, "0")} · {s.kind}
        </p>
        <h2 className="display mt-3 text-4xl md:text-5xl">{s.name}</h2>

        <dl className="mt-8 flex flex-col">
          <div className="border-t border-ink/15 py-5">
            <dt className="eyebrow text-accent">About the site</dt>
            <dd className="mt-2 text-lg leading-snug text-ink">{s.about}</dd>
          </div>
          <div className="border-t border-b border-ink/15 py-5">
            <dt className="eyebrow text-accent">On the site</dt>
            <dd className="mt-2 text-lg leading-snug text-ink/80">{s.shows}</dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={s.url}
            target="_blank"
            rel="noopener noreferrer nofollow"
            data-track="project_visit"
            data-track-slug={s.slug}
            className="group inline-flex min-h-13 items-center justify-center gap-3 rounded-lg bg-[var(--color-royal)] px-7 text-[0.9375rem] font-medium tracking-[0.005em] text-[#fffcf6] shadow-[0_12px_26px_-14px_rgba(155,17,30,0.8)] transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#b01a28] active:scale-[0.98]"
          >
            <span>Visit the website</span>
            <ArrowUpRight aria-hidden weight="bold" className="size-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            <span className="sr-only">({s.domain}, opens in a new tab)</span>
          </a>
          <Link href="/contact" data-track="cta_click" data-track-label="Ask about a site like this" className="link-underline py-2 font-mono text-xs uppercase tracking-[0.14em] text-ink/75 hover:text-ink">
            Ask about a site like this
          </Link>
        </div>
      </div>
    </article>
  );
}
