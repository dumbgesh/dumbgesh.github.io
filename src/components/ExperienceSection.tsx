import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function ExperienceSection() {
  const { experienceAndRecognition } = PORTFOLIO_DATA;
  const [education, experience, recognition] = experienceAndRecognition;

  return (
    <section
      id="experience"
      aria-label="Experience and Recognition"
      className="py-10 sm:py-14 lg:py-16 border-b border-charcoal/15 bg-white"
    >
      <div className="layout-container">
        {/* Compact Section Header */}
        <div className="pb-6 sm:pb-8 border-b border-charcoal/15 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-electric font-mono text-xs sm:text-[13px] font-bold uppercase tracking-widest">
                {"// 03 \u2022 BACKGROUND & RECOGNITION"}
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-[3.75rem] font-sans font-black tracking-tight text-charcoal leading-[1.05]">
              Experience &amp;{" "}
              <span className="font-editorial-italic font-normal text-electric">
                Recognition
              </span>
            </h2>
          </div>
          <p className="type-caption text-slate-muted max-w-md text-xs sm:text-sm lg:text-[15px] font-mono leading-relaxed">
            Undergraduate foundations, agency research experience, and an empirical financial symposium award.
          </p>
        </div>

        {/* 3 Structurally Consistent Blocks (Uniform layout with controlled personality) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 pt-8 sm:pt-10 lg:pt-12">
          {/* =========================================================================
              BLOCK 1: ACADEMICS (SDBI)
             ========================================================================= */}
          <div className="border border-charcoal/20 bg-white p-5 sm:p-6 lg:p-7 flex flex-col justify-between relative group hover:border-charcoal/40 transition-colors shadow-xs">
            {/* Blue Tape Detail */}
            <div
              className="absolute -top-2.5 left-6 w-14 h-4 bg-electric/85 border border-charcoal/30 -rotate-2 pointer-events-none select-none"
              aria-hidden="true"
            />

            <div>
              {/* Category Marker */}
              <div className="flex items-center justify-between mb-3 text-xs sm:text-[13px] font-mono">
                <span className="font-bold text-slate-muted uppercase tracking-wider">
                  01 // ACADEMICS
                </span>
                <span className="text-slate-muted text-[11px] sm:text-xs">
                  {education.period}
                </span>
              </div>

              {/* Main Heading */}
              <h3 className="font-sans font-bold text-xl sm:text-2xl lg:text-[1.6rem] text-charcoal mb-1">
                {education.title}
              </h3>

              {/* Subtitle */}
              <p className="font-editorial-italic text-sm sm:text-base lg:text-lg text-electric mb-4">
                {education.entity}
              </p>

              {/* Description Body */}
              <p className="type-body text-charcoal/90 text-xs sm:text-sm lg:text-[15px] leading-relaxed mb-6">
                {education.summary}
              </p>
            </div>

            {/* Bottom Content Area: Pinned Focus Box */}
            <div className="mt-auto pt-4 border-t border-charcoal/15">
              <span className="block text-[10px] sm:text-xs font-mono uppercase font-bold text-slate-muted mb-2 tracking-wider">
                Core Focus Areas
              </span>
              <div className="flex flex-wrap gap-1.5 font-mono text-[11px] sm:text-xs text-charcoal">
                <span className="bg-charcoal/[0.04] px-2 py-0.5 border border-charcoal/10">Probability</span>
                <span className="bg-charcoal/[0.04] px-2 py-0.5 border border-charcoal/10">Statistics</span>
                <span className="bg-charcoal/[0.04] px-2 py-0.5 border border-charcoal/10">Machine Learning</span>
                <span className="bg-charcoal/[0.04] px-2 py-0.5 border border-charcoal/10">Data Engineering</span>
              </div>
            </div>
          </div>

          {/* =========================================================================
              BLOCK 2: INDUSTRY (Production Agency)
             ========================================================================= */}
          <div className="border border-charcoal/20 bg-white p-5 sm:p-6 lg:p-7 flex flex-col justify-between relative group hover:border-charcoal/40 transition-colors shadow-xs">
            {/* Top Accent Line */}
            <div
              className="absolute -top-0.5 left-6 w-14 h-1 bg-charcoal/40 pointer-events-none select-none"
              aria-hidden="true"
            />

            <div>
              {/* Category Marker */}
              <div className="flex items-center justify-between mb-3 text-xs sm:text-[13px] font-mono">
                <span className="font-bold text-slate-muted uppercase tracking-wider">
                  02 // INDUSTRY
                </span>
                <span className="text-slate-muted text-[11px] sm:text-xs">
                  {experience.period}
                </span>
              </div>

              {/* Main Heading */}
              <h3 className="font-sans font-bold text-xl sm:text-2xl lg:text-[1.6rem] text-charcoal mb-1">
                {experience.title}
              </h3>

              {/* Subtitle */}
              <p className="font-editorial-italic text-sm sm:text-base lg:text-lg text-electric mb-4">
                {experience.entity}
              </p>

              {/* Description Body */}
              <p className="type-body text-charcoal/90 text-xs sm:text-sm lg:text-[15px] leading-relaxed mb-6">
                {experience.summary}
              </p>
            </div>

            {/* Bottom Content Area: Pinned Bullets */}
            <div className="mt-auto pt-4 border-t border-charcoal/15">
              <span className="block text-[10px] sm:text-xs font-mono uppercase font-bold text-slate-muted mb-2 tracking-wider">
                Key Contributions
              </span>
              <ul className="space-y-1.5 text-xs sm:text-[13px] font-mono text-charcoal/90">
                {experience.bullets?.map((b, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-electric select-none">&mdash;</span>
                    <span className="leading-snug">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* =========================================================================
              BLOCK 3: SYMPOSIUM (QuantFusion Award)
             ========================================================================= */}
          <div className="border border-charcoal/20 bg-white p-5 sm:p-6 lg:p-7 flex flex-col justify-between relative group hover:border-charcoal/40 transition-colors shadow-xs">
            {/* Yellow 3rd Place Stamp Badge */}
            <div className="absolute -top-3 right-5 rotate-2 z-10 pointer-events-none select-none">
              <span className="bg-yellow text-charcoal text-[10px] sm:text-xs font-mono font-bold uppercase px-2 py-0.5 border border-charcoal/50 shadow-xs">
                3rd Place
              </span>
            </div>

            <div>
              {/* Category Marker */}
              <div className="flex items-center justify-between mb-3 text-xs sm:text-[13px] font-mono">
                <span className="font-bold text-slate-muted uppercase tracking-wider">
                  03 // SYMPOSIUM
                </span>
                <span className="text-slate-muted text-[11px] sm:text-xs">
                  {recognition.period}
                </span>
              </div>

              {/* Main Heading */}
              <h3 className="font-sans font-bold text-xl sm:text-2xl lg:text-[1.6rem] text-charcoal mb-1">
                {recognition.title}
              </h3>

              {/* Subtitle */}
              <p className="font-editorial-italic text-sm sm:text-base lg:text-lg text-electric mb-4">
                {recognition.entity}
              </p>

              {/* Description Body */}
              <p className="type-body text-charcoal/90 text-xs sm:text-sm lg:text-[15px] leading-relaxed mb-6">
                {recognition.summary}
              </p>
            </div>

            {/* Bottom Content Area: Research Topic & Repo Link */}
            <div className="mt-auto pt-4 border-t border-charcoal/15 space-y-2.5">
              <div className="p-2.5 sm:p-3 bg-yellow/20 border-l-2 border-yellow">
                <span className="text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider text-charcoal/80 block mb-0.5">
                  Awarded Research Topic
                </span>
                <p className="font-editorial-italic text-xs sm:text-sm text-charcoal leading-snug">
                  &ldquo;Impact of Missing and Noisy Financial Data on Risk Models&rdquo;
                </p>
              </div>

              {recognition.link && (
                <a
                  href={recognition.link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link font-mono text-[11px] sm:text-xs uppercase tracking-wider text-electric font-bold inline-flex items-center gap-1.5 group pt-1"
                >
                  <span className="editorial-link-underline">
                    inspect repository on github
                  </span>
                  <span className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
