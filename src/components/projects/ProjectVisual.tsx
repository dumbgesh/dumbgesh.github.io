"use client";

import type { Project } from "@/types/project";

interface ProjectVisualProps {
  project: Project;
  size?: "sm" | "md" | "lg";
}

export default function ProjectVisual({
  project,
  size = "md",
}: ProjectVisualProps) {
  const heightClass =
    size === "lg"
      ? "h-52 sm:h-64 p-5 sm:p-7"
      : size === "sm"
        ? "h-28 p-3.5"
        : "h-40 sm:h-44 p-4";

  switch (project.id) {
    case "kya-ray":
      return (
        <div
          className={`${heightClass} w-full bg-[#F5F3FF] border-b border-violet-200/80 flex flex-col justify-between overflow-hidden select-none`}
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-violet-700">
            <span className="font-semibold">WINDOWS COMPANION</span>
            <span className="px-2 py-0.5 rounded bg-violet-200/70 text-violet-900 font-bold">
              Ctrl + Alt + Space
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-center my-auto">
            <div className="bg-white border border-violet-200 rounded-lg p-2.5 shadow-xs">
              <div className="text-[10px] font-mono text-slate-400 mb-1">
                Selected Text
              </div>
              <div className="text-xs font-medium text-slate-700 bg-violet-100/80 px-1.5 py-0.5 rounded">
                &ldquo;Explain this snippet...&rdquo;
              </div>
            </div>
            <div className="bg-slate-900 text-violet-100 rounded-lg p-2.5 font-mono text-[11px] shadow-xs">
              <div className="text-violet-300 text-[10px] mb-1">
                Groq &middot; Local Backend
              </div>
              <div>Explain &middot; Summarize &middot; Code</div>
            </div>
          </div>
        </div>
      );

    case "err-india":
      return (
        <div
          className={`${heightClass} w-full bg-[#F0FDFA] border-b border-teal-200/80 flex flex-col justify-between overflow-hidden select-none`}
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-teal-800">
            <span className="font-semibold">INDIA AIR QUALITY</span>
            <span className="px-2 py-0.5 rounded bg-teal-200/60 text-teal-900">
              Data Foundations
            </span>
          </div>
          <div className="flex items-center gap-3 my-auto">
            {/* Station Node Matrix */}
            <div className="grid grid-cols-4 gap-1.5 p-2 bg-white border border-teal-200 rounded-lg shrink-0">
              {[1, 1, 0, 1, 1, 1, 1, 0, 0, 1, 1, 1].map((on, i) => (
                <span
                  key={i}
                  className={`w-2.5 h-2.5 rounded-full ${
                    on ? "bg-teal-500" : "bg-teal-200"
                  }`}
                />
              ))}
            </div>
            <div className="flex-1 space-y-1.5 font-mono text-[11px] text-teal-900">
              <div className="px-2 py-1 bg-white border border-teal-200 rounded">
                src/ &rarr; Ingestion &amp; QA
              </div>
              <div className="px-2 py-1 bg-white border border-teal-200 rounded">
                notebooks/ &rarr; Station Analysis
              </div>
            </div>
          </div>
        </div>
      );

    case "pigzel":
      return (
        <div
          className={`${heightClass} w-full bg-[#FFF1F2] border-b border-rose-200/80 flex flex-col justify-between overflow-hidden select-none`}
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-rose-800">
            <span className="font-semibold">MODULAR VIDEO PIPELINE</span>
            <span className="px-2 py-0.5 rounded bg-rose-200/60 text-rose-900">
              Storyboard Flow
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-auto font-mono text-[10px]">
            <div className="bg-white border border-rose-300 rounded-lg p-2">
              <div className="font-bold text-rose-700">01. Creative</div>
              <div className="text-slate-500 mt-0.5">Partial (Mock)</div>
            </div>
            <div className="bg-white/60 border border-dashed border-rose-300 rounded-lg p-2">
              <div className="font-bold text-slate-600">02. Storyboard</div>
              <div className="text-slate-400 mt-0.5">Planned</div>
            </div>
            <div className="bg-white/60 border border-dashed border-rose-300 rounded-lg p-2">
              <div className="font-bold text-slate-600">03. Production</div>
              <div className="text-slate-400 mt-0.5">Planned</div>
            </div>
          </div>
        </div>
      );

    case "fashion-demand-forecasting":
      return (
        <div
          className={`${heightClass} w-full bg-[#FFFBEB] border-b border-amber-200/80 flex flex-col justify-between overflow-hidden select-none`}
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-amber-800">
            <span className="font-semibold">H&amp;M DEMAND FORECAST</span>
            <span className="px-2 py-0.5 rounded bg-amber-200/70 text-amber-950">
              DuckDB + Prophet
            </span>
          </div>
          <svg
            viewBox="0 0 280 76"
            className="w-full h-20 my-auto"
            aria-hidden="true"
          >
            {/* Actual line */}
            <path
              d="M10 56 L48 44 L86 50 L124 30 L162 36 L195 24"
              fill="none"
              stroke="#B45309"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* 30-day Prophet forecast */}
            <path
              d="M195 24 L230 18 L270 12"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="2.5"
              strokeDasharray="5 4"
              strokeLinecap="round"
            />
            <circle cx="195" cy="24" r="3.5" fill="#B45309" />
            <text x="198" y="42" fontSize="9" fill="#92400E" fontFamily="monospace">
              30-day window
            </text>
          </svg>
        </div>
      );

    case "asthma-attack-prediction":
      return (
        <div
          className={`${heightClass} w-full bg-[#F0F9FF] border-b border-sky-200/80 flex flex-col justify-between overflow-hidden select-none`}
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-sky-800">
            <span className="font-semibold">CLINICAL ML STUDY</span>
            <span className="px-2 py-0.5 rounded bg-sky-200/70 text-sky-950">
              CategoricalNB
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 my-auto font-mono text-[11px]">
            <div className="bg-white border border-sky-200 rounded-lg p-2">
              <div className="text-[10px] text-slate-400">Patient-Level Split</div>
              <div className="font-bold text-sky-900">65 Patients &middot; 80/20</div>
            </div>
            <div className="bg-white border border-sky-200 rounded-lg p-2">
              <div className="text-[10px] text-slate-400">Exacerbation Recall</div>
              <div className="font-bold text-sky-700">28.6% vs 0.0% Base</div>
            </div>
          </div>
        </div>
      );

    case "credit-risk-engine":
      return (
        <div
          className={`${heightClass} w-full bg-[#ECFDF5] border-b border-emerald-200/80 flex flex-col justify-between overflow-hidden select-none`}
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-emerald-800">
            <span className="font-semibold">EXPLAINABLE CREDIT API</span>
            <span className="px-2 py-0.5 rounded bg-emerald-200/70 text-emerald-950">
              FastAPI &middot; Live
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 my-auto font-mono text-[11px]">
            <div className="px-2.5 py-2 bg-white border border-emerald-200 rounded-lg text-emerald-900">
              Score &amp; Band
            </div>
            <span className="text-emerald-600">&rarr;</span>
            <div className="px-2.5 py-2 bg-emerald-600 text-white rounded-lg font-bold">
              Approve / Review / Decline
            </div>
          </div>
        </div>
      );

    case "amnesia":
    case "coact":
      return (
        <div
          className={`${heightClass} w-full bg-[#FFFDF4] border-b border-dashed border-amber-300 flex flex-col justify-between overflow-hidden select-none`}
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-amber-800">
            <span className="font-semibold">WORKBENCH SKETCH</span>
            <span className="px-2 py-0.5 rounded border border-dashed border-amber-400 bg-amber-100/70 text-amber-900">
              Unfinished
            </span>
          </div>
          <div className="my-auto font-hand text-base text-slate-600">
            {project.id === "amnesia"
              ? "Idea note: feedback loops & algorithmic blinding..."
              : "Idea note: industry project concept in progress..."}
          </div>
        </div>
      );

    default:
      return (
        <div
          className={`${heightClass} w-full bg-slate-50 border-b border-slate-200/80 flex flex-col justify-between overflow-hidden select-none`}
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-600">
            <span className="font-semibold uppercase">
              {project.architecture.languages[0] ?? "Project"}
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-200/70 text-slate-700">
              {project.status}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5 my-auto">
            {project.architecture.stack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded bg-white border border-slate-200 font-mono text-[10px] text-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      );
  }
}
