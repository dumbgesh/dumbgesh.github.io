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
        <div className="section-eyebrow mb-2">
          <span>{"// 05"}</span>
          <span>DIRECT DISPATCH &amp; INQUIRY</span>
        </div>

        {/* Headline */}
        <div className="mb-6 sm:mb-8 lg:mb-10 max-w-3xl">
          <h2 className="type-h1 text-charcoal mb-3">
            {contact.heading}
          </h2>
          <p className="font-editorial-italic text-lg sm:text-xl lg:text-2xl text-slate-muted">
            {contact.copy}
          </p>
        </div>

        {/* Direct Email Link */}
        <div className="mb-8 sm:mb-10 lg:mb-12">
          <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-widest text-slate-muted block mb-1.5">
            DIRECT EMAIL:
          </span>
          <a
            href={`mailto:${contact.email}`}
            className="font-sans font-extrabold text-xl sm:text-3xl lg:text-[2.6rem] text-charcoal hover:text-electric transition-colors editorial-link-underline break-all"
          >
            {contact.email}
          </a>
        </div>

        {/* Verified Platforms */}
        <div className="pt-6 border-t border-charcoal/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs sm:text-[13px]">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span className="text-slate-muted uppercase font-bold">
              VERIFIED LINKS:
            </span>
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-charcoal hover:text-electric transition-colors editorial-link-underline flex items-center gap-1"
            >
              <span>github [@dumbgesh]</span>
              <span>↗</span>
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-charcoal hover:text-electric transition-colors editorial-link-underline flex items-center gap-1"
            >
              <span>linkedin [/in/dumbgesh]</span>
              <span>↗</span>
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
