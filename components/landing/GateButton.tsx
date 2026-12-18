import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

const EASE = "ease-[cubic-bezier(0.32,0.72,0,1)]";

/* The landing page's closing action. */
export function GateButton({ href, label, track }: { href: string; label: string; track: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-track="cta_click"
      data-track-label={track}
      className={`lp-cta group inline-flex items-center gap-4 rounded-full bg-accent py-2 pl-7 pr-2 text-base font-semibold text-surface transition-[background-color,transform] duration-500 ${EASE} hover:bg-accent-mid active:scale-[0.98]`}
    >
      {label}
      <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-surface text-accent">
        <ArrowRight weight="bold" className={`size-4 transition-transform duration-500 ${EASE} group-hover:translate-x-0.5`} />
      </span>
    </a>
  );
}
