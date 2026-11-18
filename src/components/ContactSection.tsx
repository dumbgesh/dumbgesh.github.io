import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function ContactSection() {
  const { contact } = PORTFOLIO_DATA;

  return (
    <section
      id="contact"
      aria-label="Contact Information"
      className="py-12 sm:py-16 lg:py-20 border-b border-charcoal/15 bg-white"
    >
      <div className="layout-container">
        {/* Section Marker */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-electric font-mono text-xs sm:text-[13px] font-bold uppercase tracking-widest">
            {"// 06 \u2022 DIRECT DISPATCH"}
          </span>
          <span className="sticker-tag-blue text-[10px] sm:text-xs px-2 py-0.5">
            Inbox Open
          </span>
        </div>

        {/* Headline */}
        <div className="mb-6 sm:mb-8 lg:mb-10">
          <h2 className="text-4xl sm:text-6xl lg:text-[5rem] font-sans font-black tracking-tighter text-charcoal leading-[0.95] mb-3">
            LET&rsquo;S TALK.
          </h2>
          <p className="font-editorial-italic text-lg sm:text-xl lg:text-2xl text-slate-muted max-w-xl">
            open for conversations on data science, machine learning models, or new ideas.
          </p>
        </div>

        {/* Direct Email Link */}
        <div className="mb-8 sm:mb-10 lg:mb-12">
          <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-widest text-slate-muted block mb-1.5">
            DIRECT EMAIL:
          </span>
          <a
            href={`mailto:${contact.email}`}
            className="font-sans font-extrabold text-xl sm:text-3xl lg:text-[2.75rem] text-charcoal hover:text-electric transition-colors editorial-link-underline break-all"
          >
            {contact.email}
          </a>
        </div>

        {/* Social Handles */}
        <div className="pt-6 border-t border-charcoal/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs sm:text-[13px]">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span className="text-slate-muted uppercase font-bold">
              PLATFORMS:
            </span>
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-charcoal hover:text-electric transition-colors editorial-link-underline"
            >
              github [@dumbgesh] ↗
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-charcoal hover:text-electric transition-colors editorial-link-underline"
            >
              linkedin [/in/dumbgesh] ↗
            </a>
            <a
              href={contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-charcoal hover:text-electric transition-colors editorial-link-underline"
            >
              instagram [@dumbgesh] ↗
            </a>
          </div>

          <div className="text-slate-muted text-[11px] sm:text-xs">
            <span>MUMBAI &bull; UTC+05:30</span>
          </div>
        </div>
      </div>
    </section>
  );
}
