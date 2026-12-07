"use client";

import { useState } from "react";
import { PROJECTS } from "@/data/projects";
import ProjectVisual from "./ProjectVisual";
import { PROJECT_ACCENT_TOKENS, type Project, type ProjectCategory } from "@/types/project";

interface ProjectsExhibitionProps {
  onOpenProject: (projectId: string) => void;
}

type CategoryFilter = "all" | ProjectCategory;

const CATEGORY_TABS: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "featured", label: "Featured" },
  { id: "uncooked-dishes", label: "Uncooked Dishes" },
  { id: "more", label: "More" },
];

export default function ProjectsExhibition({
  onOpenProject,
}: ProjectsExhibitionProps) {
  const [filter, setFilter] = useState<CategoryFilter>("all");
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[0].id);

  const featured = PROJECTS.filter((p) => p.category === "featured");
  const uncooked = PROJECTS.filter((p) => p.category === "uncooked-dishes");
  const more = PROJECTS.filter((p) => p.category === "more");

  const handleCardKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    project: Project
  ) => {
    if (e.key === "Enter") {
      e.preventDefault();
      onOpenProject(project.id);
    }
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-[#FFFDF8] text-slate-900 overflow-y-auto os-scroll">
      {/* Compact Editorial Header */}
      <header className="px-5 sm:px-8 pt-6 pb-5 bg-os-cream border-b border-slate-900/8">
        <div className="w-full space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="font-sans font-bold text-2xl sm:text-3xl tracking-tight text-slate-900">
              A collection of things I&apos;ve built.
            </h1>
            <span className="font-mono text-xs text-slate-500">
              {PROJECTS.length} projects
            </span>
          </div>

          <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
            From AI-powered desktop applications to data science projects and
            experimental platforms &mdash; here&apos;s what I&apos;ve been
            working on.
          </p>

          {/* Compact Category Navigation */}
          <nav
            aria-label="Project categories"
            className="flex flex-wrap items-center gap-1.5 pt-1"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  aria-pressed={active}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-slate-900 text-white"
                      : "bg-white border border-slate-900/12 text-slate-600 hover:text-slate-900 hover:border-slate-900/25"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Exhibition Body */}
      <div className="px-5 sm:px-8 py-6 space-y-10 w-full">
        {/* 1. Featured Projects — Primary Editorial Focus */}
        {(filter === "all" || filter === "featured") && (
          <section aria-labelledby="exhibition-featured" className="space-y-4">
            <div className="flex items-baseline justify-between border-b border-slate-900/10 pb-2">
              <h2
                id="exhibition-featured"
                className="font-sans font-bold text-base sm:text-lg text-slate-900"
              >
                Featured
              </h2>
              <span className="font-mono text-[11px] text-slate-500">
                Double-click any project to open
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {featured.map((proj) => {
                const isSelected = selectedId === proj.id;
                const accent = PROJECT_ACCENT_TOKENS[proj.accent];

                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setSelectedId(proj.id)}
                    onDoubleClick={() => onOpenProject(proj.id)}
                    onKeyDown={(e) => handleCardKeyDown(e, proj)}
                    aria-pressed={isSelected}
                    className={`group flex flex-col text-left rounded-xl border bg-white overflow-hidden transition-all cursor-pointer ${
                      isSelected
                        ? "ring-2 ring-os-orange border-os-orange shadow-md"
                        : "border-slate-900/10 hover:border-slate-900/25 hover:shadow-sm"
                    }`}
                  >
                    <div className="w-full transition-transform duration-200 group-hover:scale-[1.01]">
                      <ProjectVisual project={proj} size="md" />
                    </div>

                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={`w-2.5 h-2.5 rounded-full shrink-0 ${accent.dotBg}`}
                              aria-hidden="true"
                            />
                            <h3 className="font-sans font-bold text-base sm:text-lg text-slate-900 truncate">
                              {proj.name}
                            </h3>
                          </div>
                          <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 shrink-0">
                            {proj.status}
                          </span>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {proj.shortDescription}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                        <div className="flex flex-wrap gap-1">
                          {proj.architecture.stack.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded bg-os-cream border border-slate-900/8 font-mono text-[10px] text-slate-700"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <span className="font-mono text-[11px] font-semibold text-os-orange opacity-85 group-hover:opacity-100">
                          Open &rarr;
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* 2. Uncooked Dishes — Experimental Workbench */}
        {(filter === "all" || filter === "uncooked-dishes") && (
          <section aria-labelledby="exhibition-uncooked" className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-dashed border-amber-400/60 pb-2">
              <div className="flex items-center gap-2.5">
                <h2
                  id="exhibition-uncooked"
                  className="font-sans font-bold text-base sm:text-lg text-slate-900"
                >
                  Uncooked Dishes
                </h2>
                <span className="font-hand text-sm px-2 py-0.5 rounded bg-amber-100 text-amber-900">
                  experimental workbench
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-500">
                Work in progress
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {uncooked.map((proj) => {
                const isSelected = selectedId === proj.id;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setSelectedId(proj.id)}
                    onDoubleClick={() => onOpenProject(proj.id)}
                    onKeyDown={(e) => handleCardKeyDown(e, proj)}
                    aria-pressed={isSelected}
                    className={`group flex flex-col text-left rounded-xl border border-dashed bg-[#FFFDF6] overflow-hidden transition-all cursor-pointer ${
                      isSelected
                        ? "ring-2 ring-amber-400 border-amber-500 shadow-sm"
                        : "border-amber-400/70 hover:border-amber-500"
                    }`}
                  >
                    <ProjectVisual project={proj} size="sm" />
                    <div className="p-4 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-sans font-bold text-base text-slate-900">
                          {proj.name}
                        </h3>
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded border border-dashed border-amber-400 text-amber-900">
                          {proj.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {proj.shortDescription}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* 3. More — Compact Secondary Collection */}
        {(filter === "all" || filter === "more") && (
          <section aria-labelledby="exhibition-more" className="space-y-4">
            <div className="flex items-baseline justify-between border-b border-slate-900/10 pb-2">
              <h2
                id="exhibition-more"
                className="font-sans font-bold text-base sm:text-lg text-slate-900"
              >
                More
              </h2>
              <span className="font-mono text-[11px] text-slate-500">
                {more.length} additional builds
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {more.map((proj) => {
                const isSelected = selectedId === proj.id;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setSelectedId(proj.id)}
                    onDoubleClick={() => onOpenProject(proj.id)}
                    onKeyDown={(e) => handleCardKeyDown(e, proj)}
                    aria-pressed={isSelected}
                    className={`group flex flex-col text-left rounded-xl border bg-white overflow-hidden transition-all cursor-pointer ${
                      isSelected
                        ? "ring-2 ring-os-orange border-os-orange shadow-sm"
                        : "border-slate-900/10 hover:border-slate-900/25"
                    }`}
                  >
                    <ProjectVisual project={proj} size="sm" />
                    <div className="p-3.5 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-sans font-bold text-sm text-slate-900">
                          {proj.name}
                        </h3>
                        <span className="font-mono text-[10px] text-slate-500">
                          Open &rarr;
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                        {proj.shortDescription}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
