/* A strip of names that slides without stopping, in one ink colour. Only businesses and people RURO has built a site for,
   or publications that really did feature a client, belong in it. Give an entry a `src` (an image in public/logos) to show
   the logo in black and white; without one the name is set as a wordmark. */
/* `note` sits beside a logo, for an award named after its publication. */
export type Logo = { name: string; src?: string; note?: string; tall?: boolean };

export function LogoStrip({ label, logos, lead }: { label: string; logos: Logo[]; lead?: React.ReactNode }) {
  /* the list is repeated so half of the track always fills the screen, then doubled for a seamless loop */
  const half = [...logos, ...logos];
  return (
    <section aria-label={label} className="bg-white py-8 md:py-10">
      <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-muted">{label}</p>
      {lead}
      <ul className="sr-only">
        {logos.map((l) => (
          <li key={l.name}>{l.name}</li>
        ))}
      </ul>
      <div aria-hidden className="mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <div className="lp-track lp-strip items-center">
          {[...half, ...half].map((l, i) => (
            <span key={`${l.name}-${i}`} className="mr-14 flex shrink-0 items-center gap-3 whitespace-nowrap md:mr-20">
              {l.src && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={l.src} alt="" className={`w-auto ${l.tall ? "h-16 md:h-20" : "h-9 md:h-11"}`} />
              )}
              {!l.src && !l.note && <span className="font-display text-3xl text-ink/75 md:text-4xl">{l.name}</span>}
              {l.note && <span className={`${l.src ? "border-l border-ink/25 pl-3 " : ""}text-sm font-bold uppercase tracking-[0.16em] text-ink/75 md:text-base`}>{l.note}</span>}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
