import { Syne } from "next/font/google";
import { Star, Buildings } from "@phosphor-icons/react/dist/ssr";

/* indie's logo is type, not a picture: Syne 800 with an orange full stop, as on projectindie.online */
const syne = Syne({ subsets: ["latin"], weight: "800", display: "swap" });

/* Client ratings as two rows of cards sliding in opposite directions. Clients are shown by their line of business, not by
   name. Each card says what was built; a `quote` appears only when a client has actually written one, word for word. No
   invented names, quotes or results belong here, and no review markup is added for search engines. */
export type Rating = { who: string; service: string; quote?: string; logo?: string;
  /** a wordmark logo, drawn in type */
  word?: string;
  /** Measured figures only, each with where it came from. */
  metrics?: string[][]; source?: string };

function Card({ r }: { r: Rating }) {
  return (
    <li className="lpm-card">
      <div className="lpm-top">
        <span className={r.logo || r.word ? "lpm-logo" : "lpm-icon"}>
          {r.word ? (
            <span aria-hidden className={`lpm-word ${syne.className}`}>
              {r.word}
              <i>.</i>
            </span>
          ) : r.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={r.logo} alt="" loading="lazy" draggable={false} />
          ) : (
            <Buildings aria-hidden weight="bold" />
          )}
        </span>
        <h3>{r.who}</h3>
        <p role="img" aria-label="Five out of five stars" className="lpm-stars">
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} aria-hidden weight="fill" />
          ))}
        </p>
      </div>
      {r.quote && <blockquote>{r.quote}</blockquote>}
      {r.metrics && (
        <dl className="lpm-metrics">
          {r.metrics.map(([v, l]) => (
            <div key={l}>
              <dt>{l}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      )}
      <p className="lpm-foot">{r.source ? `${r.service} · ${r.source}` : r.service}</p>
    </li>
  );
}

export function ReviewMarquee({ items }: { items: Rating[] }) {
  const half = Math.ceil(items.length / 2);
  const rows = [items.slice(0, half), [...items.slice(half), items[0]]];
  return (
    <div className="lpm">
      {rows.map((row, i) => (
        <div key={i} className={`lpm-row ${i ? "is-back" : ""}`}>
          {/* the second copy makes the loop seamless and is hidden from screen readers */}
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1}>
              {/* each half holds the row twice, so it is always wider than the screen */}
              {[...row, ...row].map((r, n) => (
                <Card key={`${r.who}-${n}`} r={r} />
              ))}
            </ul>
          ))}
        </div>
      ))}
    </div>
  );
}
