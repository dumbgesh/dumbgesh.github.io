import Image from "next/image";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function ProjectsSection() {
  const { projects } = PORTFOLIO_DATA;

  return (
    <section
      id="projects"
      aria-label="Engineering Projects Collection"
      className="py-14 sm:py-20 border-b border-charcoal/15 bg-white"
    >
      <div className="layout-container">
        {/* Section Header */}
        <div className="pb-8 sm:pb-10 border-b border-charcoal/15 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="section-eyebrow mb-2">
              <span>{"// 02"}</span>
              <span>PROJECTS OVERVIEW</span>
            </div>
            <h2 className="type-h1 text-charcoal">
              Selected Works &amp;{" "}
              <span className="font-editorial-italic font-normal text-electric">
                Studies
              </span>
            </h2>
          </div>
          <p className="type-caption text-slate-muted max-w-md font-mono text-xs sm:text-[13px] leading-relaxed">
            A compact collection of machine learning studies, data engineering telemetry pipelines, backend APIs, and upcoming systems.
          </p>
        </div>

        {/* =========================================================================
            COMPACT 5-PROJECT COLLECTION (Consistent Proportions & Minimal Blocks)
           ========================================================================= */}
        <div className="pt-8 sm:pt-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {projects.map((proj, idx) => (
              <article
                key={proj.id}
                className="border border-charcoal/15 bg-white flex flex-col justify-between group hover:border-charcoal/30 transition-colors shadow-xs"
              >
                {/* Visual Header with Consistent Aspect Ratio (16/9) */}
                <div className="relative w-full aspect-[16/10] bg-charcoal/[0.02] border-b border-charcoal/10 overflow-hidden flex items-center justify-center p-3">
                  {proj.image ? (
                    <div className="relative w-full h-full flex items-center justify-center">
                      <Image
                        src={proj.image}
                        alt={proj.imageAlt || proj.title}
                        fill
                        className="object-contain p-1 group-hover:scale-[1.02] transition-transform duration-200"
                      />
                    </div>
                  ) : proj.id === "coact" ? (
                    /* Restrained Architectural Graphic for Coact */
                    <div className="w-full h-full flex flex-col justify-between p-3 font-mono text-[10px] bg-white border border-charcoal/10 select-none">
                      <div className="flex items-center justify-between text-slate-muted border-b border-charcoal/10 pb-1.5">
                        <span className="font-bold text-charcoal">COACT // ARCHITECTURE</span>
                        <span className="text-[9px] text-yellow-700 bg-yellow/20 px-1 py-0.5">YET TO START</span>
                      </div>
                      <div className="flex items-center justify-around py-2 text-center text-charcoal/80">
                        <div className="p-1.5 bg-charcoal/[0.03] border border-charcoal/15 text-[10px]">Client Tab</div>
                        <span className="text-electric font-bold">&harr;</span>
                        <div className="p-1.5 bg-electric/[0.06] border border-electric/30 text-[10px] text-electric font-semibold">Gateway</div>
                        <span className="text-electric font-bold">&harr;</span>
                        <div className="p-1.5 bg-charcoal/[0.03] border border-charcoal/15 text-[10px]">Workspace</div>
                      </div>
                      <div className="text-[9px] text-slate-muted border-t border-charcoal/10 pt-1 flex justify-between">
                        <span>WebSockets &bull; Environment Isolation</span>
                        <span>[concept stage]</span>
                      </div>
                    </div>
                  ) : proj.id === "quickloan-nbfc-chatbot" ? (
                    /* Restrained Graphic for QuickLoan */
                    <div className="w-full h-full flex flex-col justify-between p-3 font-mono text-[10px] bg-white border border-charcoal/10 select-none">
                      <div className="flex items-center justify-between text-slate-muted border-b border-charcoal/10 pb-1.5">
                        <span className="font-bold text-charcoal">QUICKLOAN // INTAKE PIPELINE</span>
                        <span className="text-electric text-[9px]">LLAMA 3.3 70B + GROQ</span>
                      </div>
                      <div className="space-y-1.5 py-1 text-charcoal/80">
                        <div className="flex items-center justify-between p-1 bg-charcoal/[0.02] border border-charcoal/10 text-[10px]">
                          <span>01. User Query</span>
                          <span className="text-slate-muted">&rarr; Sanitized</span>
                        </div>
                        <div className="flex items-center justify-between p-1 bg-charcoal/[0.02] border border-charcoal/10 text-[10px]">
                          <span>02. Policy Context</span>
                          <span className="text-slate-muted">&rarr; Retrieved</span>
                        </div>
                        <div className="flex items-center justify-between p-1 bg-electric/[0.04] border border-electric/25 text-[10px] text-electric font-semibold">
                          <span>03. Loan Evaluation</span>
                          <span>&rarr; Formulated</span>
                        </div>
                      </div>
                      <div className="text-[9px] text-slate-muted border-t border-charcoal/10 pt-1 flex justify-between">
                        <span>Domain Policy Prompting</span>
                        <span>[prototype]</span>
                      </div>
                    </div>
                  ) : (
                    /* Restrained Graphic for Credit Risk Engine */
                    <div className="w-full h-full flex flex-col justify-between p-3 font-mono text-[10px] bg-white border border-charcoal/10 select-none">
                      <div className="flex items-center justify-between text-slate-muted border-b border-charcoal/10 pb-1.5">
                        <span className="font-bold text-charcoal">RISK ENGINE // DECISION MATRIX</span>
                        <span className="text-electric text-[9px]">FASTAPI REST</span>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5 py-1 font-mono text-[10px]">
                        <div className="p-1.5 bg-charcoal/[0.02] border border-charcoal/10">
                          <span className="text-[9px] text-slate-muted block">Score</span>
                          <span className="font-bold text-charcoal">Objective Num</span>
                        </div>
                        <div className="p-1.5 bg-charcoal/[0.02] border border-charcoal/10">
                          <span className="text-[9px] text-slate-muted block">Risk Band</span>
                          <span className="font-bold text-electric">Categorized</span>
                        </div>
                        <div className="p-1.5 bg-charcoal/[0.02] border border-charcoal/10">
                          <span className="text-[9px] text-slate-muted block">Decision</span>
                          <span className="font-bold text-charcoal">Rule Outcome</span>
                        </div>
                        <div className="p-1.5 bg-charcoal/[0.02] border border-charcoal/10">
                          <span className="text-[9px] text-slate-muted block">Drivers</span>
                          <span className="font-bold text-slate-muted">Explainable</span>
                        </div>
                      </div>
                      <div className="text-[9px] text-slate-muted border-t border-charcoal/10 pt-1 flex justify-between">
                        <span>Pydantic &bull; Deterministic Rules</span>
                        <span>[production api]</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Content Area */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Category & Status Row */}
                    <div className="flex items-center justify-between text-xs font-mono mb-2.5">
                      <span className="text-slate-muted uppercase font-bold text-[11px]">
                        0{idx + 1} {"//"} {proj.category}
                      </span>
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.5 border font-semibold ${proj.status.includes("Upcoming") || proj.status.includes("Yet to start")
                            ? "bg-yellow/20 text-charcoal border-yellow/40"
                            : proj.status.includes("Research")
                              ? "bg-charcoal/[0.04] text-charcoal border-charcoal/20"
                              : "bg-electric/[0.05] text-electric border-electric/30"
                          }`}
                      >
                        {proj.status}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-sans font-bold text-xl text-charcoal group-hover:text-electric transition-colors mb-2">
                      {proj.title}
                    </h3>

                    {/* Description */}
                    <p className="type-caption text-charcoal/80 text-xs sm:text-[13px] leading-relaxed mb-4">
                      {proj.description}
                    </p>
                  </div>

                  {/* Footer: Tags & Link */}
                  <div className="pt-4 border-t border-charcoal/10 mt-auto">
                    <div className="flex flex-wrap gap-1 mb-3">
                      {proj.tags.map((t) => (
                        <span key={t} className="tag-pill text-[10px]">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-end">
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link font-mono text-xs uppercase tracking-wider text-slate-muted group-hover:text-electric font-semibold inline-flex items-center gap-1"
                      >
                        <span>inspect repository</span>
                        <span className="text-electric">&rarr;</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
