"use client";

import { getProjectById } from "@/data/projects";
import { AppHeader, AppSectionHeading } from "./AppShellPrimitives";

interface ExperimentsWindowProps {
  onOpenProject: (projectId: string) => void;
}

const LAB_ENTRIES = [
  {
    projectId: "amnesia",
    stage: "Research / Unfinished",
    note: "Exploring selective feedback loops, algorithmic blinding, and credit-risk model reliability.",
    tone: "bg-os-pink/55 border-pink-200",
  },
  {
    projectId: "coact",
    stage: "Concept / Unfinished",
    note: "Early-stage industry project idea currently being scoped.",
    tone: "bg-os-yellow/60 border-amber-200",
  },
  {
    projectId: "pigzel",
    stage: "Prototype / Active",
    note: "Testing modular multi-stage AI video workflows using a mock LLM provider before live model integration.",
    tone: "bg-os-blue/50 border-sky-200",
  },
  {
    projectId: "err-india",
    stage: "Data Lab / Active",
    note: "Evaluating Indian air-quality monitoring stations, data quality anomalies, and ingestion pipelines.",
    tone: "bg-os-mint/70 border-emerald-200",
  },
];

export default function ExperimentsWindow({
  onOpenProject,
}: ExperimentsWindowProps) {
  return (
    <div className="flex-1 min-h-0 flex flex-col bg-[#FFFDF8] text-slate-900 overflow-y-auto os-scroll">
      <AppHeader
        title="Experiments"
        subtitle="A creative workbench for prototypes, research notes, and unfinished ideas in motion."
        badge="Lab Workbench"
        accentDotClass="bg-emerald-400"
      />

      <div className="px-5 sm:px-8 py-6 space-y-6">
        <AppSectionHeading>Active Prototypes &amp; Sketches</AppSectionHeading>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {LAB_ENTRIES.map((entry) => {
            const proj = getProjectById(entry.projectId);
            if (!proj) return null;

            return (
              <div
                key={entry.projectId}
                className={`rounded-xl border border-dashed p-5 flex flex-col justify-between gap-4 ${entry.tone}`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-sans font-bold text-base text-slate-900">
                      {proj.name}
                    </h3>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-white/80 border border-slate-900/10 text-slate-700">
                      {entry.stage}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {entry.note}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-900/8">
                  <span className="font-mono text-[11px] text-slate-500">
                    {proj.architecture.stack.join(" · ")}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenProject(proj.id)}
                    className="px-3 py-1 rounded-lg bg-white hover:bg-slate-900 hover:text-white border border-slate-900/12 font-mono text-[11px] font-semibold text-slate-800 transition-colors cursor-pointer"
                  >
                    Inspect &rarr;
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
