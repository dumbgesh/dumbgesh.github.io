import Image from "next/image";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function ProjectsSection() {
  const { featuredProjects, catalogueProjects } = PORTFOLIO_DATA;
  const [kyaRay, asthmaProject] = featuredProjects;

  return (
    <section
      id="projects"
      aria-label="Featured Projects and Catalogue"
      className="py-10 sm:py-14 lg:py-16 border-b border-charcoal/15 bg-white"
    >
      <div className="layout-container">
        {/* Compact Section Header */}
        <div className="pb-6 sm:pb-8 border-b border-charcoal/15 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-electric font-mono text-xs sm:text-[13px] font-bold uppercase tracking-widest">
                {"// 02 \u2022 FEATURED SYSTEMS & EXPLORATIONS"}
              </span>
              <span className="sticker-tag-blue text-[10px] sm:text-xs px-2 py-0.5">
                Verified Builds
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-[3.75rem] font-sans font-black tracking-tight text-charcoal leading-[1.05]">
              Selected Works &amp;{" "}
              <span className="font-editorial-italic font-normal text-electric">
                Studies
              </span>
            </h2>
          </div>
          <p className="type-caption text-slate-muted max-w-md text-xs sm:text-sm lg:text-[15px] font-mono leading-relaxed">
            Two in-depth explorations with empirical evaluations, followed by focused APIs and production pipelines.
          </p>
        </div>

        {/* =========================================================================
            FEATURED PROJECT 1: KYA-RAY (Asymmetrical Broadsheet Spread)
           ========================================================================= */}
        <article
          className="py-8 sm:py-12 lg:py-14 border-b border-charcoal/15"
          aria-labelledby="heading-kya-ray"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 font-mono text-xs sm:text-[13px] text-slate-muted mb-2">
                  <span className="text-charcoal font-bold">01 // DESKTOP SYSTEM</span>
                  <span>&bull;</span>
                  <span className="text-electric uppercase">{kyaRay.status}</span>
                </div>

                <h3
                  id="heading-kya-ray"
                  className="font-sans font-black text-3xl sm:text-4xl lg:text-5xl text-charcoal tracking-tight mb-2"
                >
                  {kyaRay.title}
                </h3>

                <p className="font-editorial-italic text-base sm:text-lg lg:text-xl text-electric mb-4">
                  {kyaRay.subtitle}
                </p>

                <p className="type-body text-charcoal text-sm sm:text-base lg:text-[1.0625rem] leading-relaxed mb-5">
                  {kyaRay.description}
                </p>

                {/* Technical Mechanics */}
                <div className="border-l-2 border-charcoal/30 pl-3.5 mb-5 space-y-1.5 bg-charcoal/[0.015] py-2.5 pr-2">
                  <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider text-slate-muted block">
                    Technical Mechanics
                  </span>
                  <ul className="space-y-1.5 text-xs sm:text-[13px] font-mono text-charcoal/90">
                    {kyaRay.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-electric select-none">&rsaquo;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {kyaRay.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] sm:text-xs font-mono text-slate-muted bg-charcoal/[0.04] px-2.5 py-1 border border-charcoal/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Link */}
              <div>
                <a
                  href={kyaRay.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link font-mono text-xs sm:text-[13px] uppercase tracking-wider text-electric font-bold inline-flex items-center gap-2 group"
                >
                  <span className="editorial-link-underline">
                    inspect repository on github
                  </span>
                  <span className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </a>
              </div>
            </div>

            {/* Right Graphic Preview (Real Kya-Ray Screenshot) */}
            <div className="lg:col-span-6">
              <div className="relative border border-charcoal/20 bg-white p-2.5 sm:p-3.5 shadow-xs transform lg:rotate-1 hover:rotate-0 transition-transform duration-300">
                <div className="relative w-full overflow-hidden bg-white border border-charcoal/10 flex items-center justify-center">
                  <Image
                    src={kyaRay.image}
                    alt={kyaRay.imageAlt}
                    width={627}
                    height={275}
                    className="w-full h-auto object-contain block"
                    priority
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between text-[11px] sm:text-xs font-mono text-slate-muted">
                  <span>[fig. 01: production desktop runtime]</span>
                  <span className="font-semibold text-charcoal">Ctrl + Space</span>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* =========================================================================
            FEATURED PROJECT 2: ASTHMA PREDICTION (Inverted Asymmetrical Composition)
           ========================================================================= */}
        <article
          className="py-8 sm:py-12 lg:py-14 border-b border-charcoal/15"
          aria-labelledby="heading-asthma"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Graphic Preview on Left */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative border border-charcoal/20 bg-white p-3 sm:p-4 shadow-xs transform lg:-rotate-1 hover:rotate-0 transition-transform duration-300">
                <div className="relative w-full aspect-[16/10] bg-white border border-charcoal/10 overflow-hidden flex items-center justify-center">
                  <Image
                    src={asthmaProject.image}
                    alt={asthmaProject.imageAlt}
                    fill
                    className="object-contain p-2"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between text-[11px] sm:text-xs font-mono text-slate-muted">
                  <span>[dossier: 195 observations &bull; 65 patients &bull; 22 features]</span>
                  <span className="font-semibold text-charcoal">76.3% test acc</span>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 font-mono text-xs sm:text-[13px] text-slate-muted mb-2">
                  <span className="text-charcoal font-bold">02 // CLINICAL STUDY</span>
                  <span>&bull;</span>
                  <span className="text-electric uppercase">{asthmaProject.status}</span>
                </div>

                <h3
                  id="heading-asthma"
                  className="font-sans font-black text-2xl sm:text-4xl lg:text-[2.6rem] text-charcoal tracking-tight mb-2"
                >
                  {asthmaProject.title}
                </h3>

                <p className="font-editorial-italic text-base sm:text-lg lg:text-xl text-electric mb-4">
                  {asthmaProject.subtitle}
                </p>

                <p className="type-body text-charcoal text-sm sm:text-base lg:text-[1.0625rem] leading-relaxed mb-5">
                  {asthmaProject.description}
                </p>

                {/* Evaluated Clinical Insight */}
                <div className="p-3.5 sm:p-4 bg-yellow/15 border-l-2 border-yellow mb-5">
                  <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider text-charcoal block mb-0.5">
                    Evaluated Insight &bull; Patient Grouping
                  </span>
                  <p className="text-xs sm:text-[13px] font-mono text-charcoal leading-relaxed">
                    Patient-grouped 80/20 train/test split: 76.3% test accuracy vs. 81.6%
                    majority-class baseline. Highlights the critical challenge of severe class
                    imbalance in clinical pediatric observations.
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {asthmaProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] sm:text-xs font-mono text-slate-muted bg-charcoal/[0.04] px-2.5 py-1 border border-charcoal/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Link */}
              <div>
                <a
                  href={asthmaProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link font-mono text-xs sm:text-[13px] uppercase tracking-wider text-electric font-bold inline-flex items-center gap-2 group"
                >
                  <span className="editorial-link-underline">
                    view study repository on github
                  </span>
                  <span className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* =========================================================================
            INTEGRATED COMPACT CATALOGUE OF OTHER BUILDS & PIPELINES
           ========================================================================= */}
        <div className="pt-8 sm:pt-10 lg:pt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 border-b border-charcoal/20 mb-5">
            <div className="flex items-center gap-3">
              <span className="text-xs sm:text-sm font-mono uppercase tracking-widest text-charcoal font-bold">
                {"// ADDITIONAL BUILDS & PIPELINES"}
              </span>
              <span className="text-[10px] sm:text-xs font-mono text-slate-muted bg-charcoal/[0.04] px-2.5 py-0.5 border border-charcoal/10">
                4 Focused Entries
              </span>
            </div>
            <span className="text-[11px] sm:text-xs font-mono text-slate-muted">
              Production APIs &bull; ML Scoring &bull; Full-Stack Systems
            </span>
          </div>

          {/* Compact 2-Column Responsive Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
            {catalogueProjects.map((proj, idx) => (
              <a
                key={proj.id}
                href={proj.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 sm:p-5 lg:p-6 border border-charcoal/15 bg-white hover:border-electric hover:shadow-xs transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs sm:text-sm font-mono text-slate-muted font-bold">
                        0{idx + 1}
                      </span>
                      <h4 className="font-sans font-bold text-base sm:text-lg text-charcoal group-hover:text-electric transition-colors">
                        {proj.title}
                      </h4>
                    </div>
                    <span className="text-[10px] sm:text-[11px] font-mono text-slate-muted border border-charcoal/15 px-2 py-0.5 bg-charcoal/[0.02]">
                      {proj.status}
                    </span>
                  </div>

                  <p className="type-caption text-charcoal/80 text-xs sm:text-sm lg:text-[15px] leading-relaxed mb-3">
                    {proj.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-charcoal/10 flex items-center justify-between text-xs sm:text-[13px] font-mono">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] sm:text-[11px] text-slate-muted"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                  <span className="text-slate-muted group-hover:text-electric group-hover:translate-x-0.5 transition-transform flex items-center gap-1 font-semibold text-[11px] sm:text-xs">
                    inspect ↗
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
