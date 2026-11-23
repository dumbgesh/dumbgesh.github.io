import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function ExperienceSection() {
  const { experienceAndRecognition } = PORTFOLIO_DATA;
  const [education, experience, recognition] = experienceAndRecognition;

  return (
    <section
      id="experience"
      aria-label="Experience and Recognition"
      className="py-14 sm:py-20 border-b border-charcoal/15 bg-white"
    >
      <div className="layout-container">
        {/* Section Header */}
        <div className="pb-8 sm:pb-12 border-b border-charcoal/15 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="section-eyebrow mb-2">
              <span>{"// 03"}</span>
              <span>BACKGROUND &amp; RECOGNITION</span>
            </div>
            <h2 className="type-h1 text-charcoal">
              Experience &amp;{" "}
              <span className="font-editorial-italic font-normal text-electric">
                Recognition
              </span>
            </h2>
          </div>
          <p className="type-caption text-slate-muted max-w-md font-mono text-xs sm:text-[13px] leading-relaxed">
            Data science undergraduate foundations, agency research experience, and an empirical credit risk symposium award.
          </p>
        </div>

        {/* 3 Distinct Typographic Voices */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 pt-8 sm:pt-12">
          {/* =========================================================================
              BLOCK 1: ACADEMICS / EDUCATION (Typographic Specimen Treatment)
             ========================================================================= */}
          <div className="border border-charcoal/15 bg-white p-6 sm:p-7 flex flex-col justify-between hover:border-charcoal/30 transition-colors shadow-xs">
            <div>
              {/* Category Marker */}
              <div className="flex items-center justify-between mb-4 text-xs font-mono">
                <span className="font-bold text-slate-muted uppercase tracking-wider">
                  01 // EDUCATION
                </span>
                <span className="text-slate-muted text-[11px]">
                  {education.period}
                </span>
              </div>

              {/* Main Heading */}
              <h3 className="font-sans font-bold text-xl sm:text-2xl text-charcoal mb-1">
                {education.title}
              </h3>

              {/* Entity */}
              <p className="font-editorial-italic text-sm sm:text-base text-electric mb-4">
                {education.entity}
              </p>

              {/* Summary */}
              <p className="type-body text-charcoal/90 text-xs sm:text-sm leading-relaxed mb-5">
                {education.summary}
              </p>

              {/* Coursework Bullets */}
              {education.bullets && (
                <ul className="space-y-1.5 text-xs font-mono text-charcoal/80 mb-6">
                  {education.bullets.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-electric select-none font-bold">&bull;</span>
                      <span className="leading-snug">{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Coursework Tags */}
            <div className="mt-auto pt-4 border-t border-charcoal/10">
              <span className="block text-[10px] font-mono uppercase font-bold text-slate-muted mb-2 tracking-wider">
                Core Coursework Focus
              </span>
              <div className="flex flex-wrap gap-1 font-mono text-xs">
                <span className="tag-pill">SQL</span>
                <span className="tag-pill">Power BI</span>
                <span className="tag-pill">Machine Learning</span>
                <span className="tag-pill">Time Series</span>
                <span className="tag-pill">Big Data</span>
              </div>
            </div>
          </div>

          {/* =========================================================================
              BLOCK 2: INDUSTRY EXPERIENCE (Agency Research Report Treatment)
             ========================================================================= */}
          <div className="border border-charcoal/15 bg-white p-6 sm:p-7 flex flex-col justify-between hover:border-charcoal/30 transition-colors shadow-xs">
            <div>
              {/* Category Marker */}
              <div className="flex items-center justify-between mb-4 text-xs font-mono">
                <span className="font-bold text-slate-muted uppercase tracking-wider">
                  02 // EXPERIENCE
                </span>
                <span className="text-slate-muted text-[11px]">
                  {experience.period}
                </span>
              </div>

              {/* Main Heading */}
              <h3 className="font-sans font-bold text-xl sm:text-2xl text-charcoal mb-1">
                {experience.title}
              </h3>

              {/* Entity */}
              <p className="font-editorial-italic text-sm sm:text-base text-electric mb-4">
                {experience.entity}
              </p>

              {/* Summary */}
              <p className="type-body text-charcoal/90 text-xs sm:text-sm leading-relaxed mb-4">
                {experience.summary}
              </p>

              {/* Bullets */}
              {experience.bullets && (
                <ul className="space-y-2 text-xs font-mono text-charcoal/80 mb-6">
                  {experience.bullets.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-electric select-none font-bold">&bull;</span>
                      <span className="leading-snug">{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Focus Tags */}
            <div className="mt-auto pt-4 border-t border-charcoal/10">
              <span className="block text-[10px] font-mono uppercase font-bold text-slate-muted mb-2 tracking-wider">
                Methodology &amp; Tooling
              </span>
              <div className="flex flex-wrap gap-1 font-mono text-xs">
                <span className="tag-pill">Competitive Analysis</span>
                <span className="tag-pill">Audience Segmentation</span>
                <span className="tag-pill">AI Lead Pipelines</span>
              </div>
            </div>
          </div>

          {/* =========================================================================
              BLOCK 3: RECOGNITION (Award Feature Treatment)
             ========================================================================= */}
          <div className="border border-charcoal/15 bg-white p-6 sm:p-7 flex flex-col justify-between hover:border-charcoal/30 transition-colors shadow-xs relative">
            {/* Top Right Stamp Badge */}
            <div className="absolute -top-3 right-5">
              <span className="section-eyebrow-badge-yellow shadow-xs">
                ★ 3RD PLACE AWARD
              </span>
            </div>

            <div>
              {/* Category Marker */}
              <div className="flex items-center justify-between mb-4 text-xs font-mono">
                <span className="font-bold text-slate-muted uppercase tracking-wider">
                  03 // RECOGNITION
                </span>
                <span className="text-slate-muted text-[11px]">
                  {recognition.period}
                </span>
              </div>

              {/* Main Heading */}
              <h3 className="font-sans font-bold text-xl sm:text-2xl text-charcoal mb-1">
                {recognition.title}
              </h3>

              {/* Entity */}
              <p className="font-editorial-italic text-sm sm:text-base text-electric mb-4">
                {recognition.entity}
              </p>

              {/* Summary */}
              <p className="type-body text-charcoal/90 text-xs sm:text-sm leading-relaxed mb-4">
                {recognition.summary}
              </p>

              {/* Bullets */}
              {recognition.bullets && (
                <ul className="space-y-2 text-xs font-mono text-charcoal/80 mb-6">
                  {recognition.bullets.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-electric select-none font-bold">&bull;</span>
                      <span className="leading-snug">{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Bottom Content Area: Link */}
            <div className="mt-auto pt-4 border-t border-charcoal/10 flex items-center justify-between">
              <div className="flex flex-wrap gap-1 font-mono text-xs">
                <span className="tag-pill">Credit Risk</span>
                <span className="tag-pill">PD Models</span>
              </div>
              {recognition.link && (
                <a
                  href={recognition.link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link font-mono text-xs text-electric font-bold hover:underline inline-flex items-center gap-1"
                >
                  <span>code ↗</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
