import { MaskLines, Reveal } from "../ui/Reveal";

/* Why a personal website matters, in plain words. An editorial statement on
   the left, three short principles, and the sculpture standing in its own clouds on the right. The copy is the brief's; nothing here makes a claim about the product. */

const principles = [
  { n: "01", t: "Credibility", d: "One professional page that backs up what you say." },
  { n: "02", t: "Control", d: "Your story in your words, not whatever a search shows." },
  { n: "03", t: "Ownership", d: "The address, the content and the site are yours." },
];

export function HomeIntro() {
  return (
    <section aria-labelledby="intro-title" className="relative overflow-hidden bg-white py-24 md:py-36">
      <div className="relative z-10 container-ed relative grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="relative z-10 lg:col-span-6">
          <p className="eyebrow text-accent">Why a personal website</p>
          <h2 id="intro-title" className="display mt-6 text-[clamp(2.75rem,5.4vw,5.5rem)] leading-[1]">
            <MaskLines lines={["A website you own,", <span key="b">in your <span className="hl">own words.</span></span>]} />
          </h2>
          <Reveal className="mt-8 max-w-lg">
            <p className="text-lg leading-relaxed text-ink/75">
              Clients, partners and investors look you up before they meet you. A personal website gives them one accurate place to see who you are and what you have built.
            </p>
          </Reveal>
          <ol className="mt-12 grid max-w-2xl gap-8 border-t border-line pt-8 sm:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal as="li" key={p.n} delay={0.1 + i * 0.08}>
                <span className="grid size-9 place-items-center rounded-full border border-line bg-surface text-xs text-ink/70">{p.n}</span>
                <p className="display mt-4 text-2xl leading-tight">{p.t}</p>
                <p className="mt-2 text-sm leading-snug text-ink/70">{p.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* one painting in an arched frame, on a soft warm halo */}
        <div className="relative lg:col-span-6">
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(230,194,122,0.14),transparent)]" />
          <figure className="mx-auto w-full max-w-[26rem] lg:ml-auto lg:mr-6">
            <div className="overflow-hidden rounded-t-[999px] rounded-b-2xl shadow-[0_40px_70px_-30px_rgba(23,35,59,0.55)] ring-1 ring-[#17233b]/15">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/art/cta/pegasus-arch.webp" alt="" aria-hidden loading="lazy" draggable={false} className="aspect-[0.72] w-full select-none object-cover" />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
