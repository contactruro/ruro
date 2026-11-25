import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { ProjectRow } from "@/components/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";
import { BuiltSiteRow } from "@/components/BuiltSiteCard";
import { projects, builtSites, type Project, type BuiltSite } from "@/lib/projects";

export const metadata: Metadata = pageMeta({
  title: "Projects we have done",
  description:
    "Websites RURO designed and built: full case studies for Keshav Home Interiors and Steven Bennett, and five more live sites, including Northbeam Infra, Arcvale Door Systems, indie, Stat6 and X6.",
  path: "/projects",
});

/* The order of the list. A site with a full case study (Keshav, Steven Bennett) keeps its two buttons; the others link to the live site. */
type Item = { slug: string; p: Project } | { slug: string; b: BuiltSite };
const ORDER = ["x6", "indie-studio", "northbeam-infra", "stat6-gulf", "keshav-home-interiors", "arcvale", "steven-bennett"];

export default function ProjectsPage() {
  const items = ORDER.flatMap<Item>((slug) => {
    const p = projects.find((x) => x.slug === slug);
    if (p) return [{ slug, p }];
    const b = builtSites.find((x) => x.slug === slug);
    return b ? [{ slug, b }] : [];
  });
  return (
    <>
      <PageHeader
        tone="sky"
        scene="sun"
        eyebrow="Projects we have done"
        lines={["Sites we built,", <span key="b" className="text-accent">end to end.</span>]}
        intro={
          <p>
            Websites we built, end to end. Two of them have a full case study: the brief, how we worked with the client,
            what we delivered and how the finished site measures up. The others link straight to the live site.
          </p>
        }
        aside={
          <p className="rounded-2xl border border-dashed border-accent/60 p-6 text-sm text-ink/70">
            <span className="eyebrow mb-3 inline-block text-accent">Please note</span>
            <br />
            These are sites RURO built. The{" "}
            <Link href="/sample" className="link-underline text-accent">
              showcase concepts
            </Link>{" "}
            and the{" "}
            <Link href="/work" className="link-underline text-accent">
              studies of other people’s sites
            </Link>{" "}
            are not client work.
          </p>
        }
      />

      <div className="relative isolate">
        <div className="container-ed relative z-10 flex flex-col gap-24 pb-32 md:gap-32">
          {items.map((it, i) => (
            <Reveal key={it.slug}>
              {"p" in it ? <ProjectRow p={it.p} index={i} priority={i < 2} /> : <BuiltSiteRow s={it.b} index={i} />}
            </Reveal>
          ))}
        </div>
      </div>
      <FinalCta variant="work" />
    </>
  );
}
