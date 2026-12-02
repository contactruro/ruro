import { ArrowRight, ChatCircleText, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { whatsapp, wa } from "@/lib/site";

/* The enquiry, as a WhatsApp chat. Nothing is typed on this site and nothing is collected here: each choice opens a chat with
   the studio with the first message already written, and the visitor presses send. */

const TOPICS = [
  { label: "A personal website", note: "For a founder, executive or professional", href: wa.personal },
  { label: "A website for my business", note: "Clear offer, more enquiries", href: wa.business },
  { label: "A review of my online presence", note: "What people find when they search you", href: wa.audit },
];

export function WhatsAppPanel({ audit = false }: { audit?: boolean }) {
  const lead = audit ? TOPICS[2] : TOPICS[0];
  const rest = TOPICS.filter((t) => t !== lead);
  return (
    <div>
      <p className="eyebrow flex items-center gap-2 text-accent">
        <ChatCircleText aria-hidden weight="fill" className="size-4" /> Chat with us
      </p>
      <h2 className="display mt-4 text-4xl leading-[1.05] text-[#17233b] md:text-5xl">The quickest way is WhatsApp.</h2>
      <p className="mt-4 max-w-md text-lg leading-relaxed text-ink/70">Tap below. A chat opens with your first message already written. Add a line about yourself and press send.</p>

      <a
        href={lead.href}
        target="_blank"
        rel="noopener noreferrer"
        data-track="whatsapp_start"
        data-track-label={lead.label}
        className="group mt-8 flex items-center gap-4 rounded-2xl bg-[#17233b] p-5 text-[#f5efe3] shadow-[0_24px_40px_-24px_rgba(23,35,59,0.7)] transition-[background-color,transform] duration-300 hover:bg-[#2e4163] active:scale-[0.99] md:p-6"
      >
        <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[#25d366] text-white">
          <WhatsappLogo aria-hidden weight="fill" className="size-8" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-lg font-semibold leading-tight md:text-xl">Chat on WhatsApp</span>
          <span className="mt-0.5 block text-sm text-[#f5efe3]/70">{whatsapp.display} · about {lead.label.toLowerCase()}</span>
        </span>
        <ArrowRight aria-hidden weight="bold" className="size-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
      </a>

      <p className="mt-8 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-ink/55">Or start with something else</p>
      <ul className="mt-3 grid gap-2">
        {rest.map((t) => (
          <li key={t.label}>
            <a href={t.href} target="_blank" rel="noopener noreferrer" data-track="whatsapp_start" data-track-label={t.label} className="group flex items-center justify-between gap-4 rounded-xl border border-[#17233b]/15 bg-white/70 px-5 py-4 transition-colors duration-300 hover:border-[#17233b] hover:bg-white">
              <span>
                <span className="block font-medium text-[#17233b]">{t.label}</span>
                <span className="block text-sm text-ink/60">{t.note}</span>
              </span>
              <WhatsappLogo aria-hidden weight="fill" className="size-6 shrink-0 text-[#25d366]" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
