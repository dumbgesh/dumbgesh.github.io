"use client";

import { useState } from "react";
import { PROJECTS } from "@/data/projects";
import ProjectLauncher from "./ProjectLauncher";
import ProjectPreview from "./ProjectPreview";
import type { Project, ProjectCategory } from "@/types/project";

interface ProjectsAppProps {
  onOpenProject: (project: Project) => void;
}

const FILTER_TABS: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All (12)" },
  { id: "featured", label: "Featured" },
  { id: "uncooked-dishes", label: "Uncooked Dishes" },
  { id: "more", label: "More" },
];

export default function ProjectsApp({ onOpenProject }: ProjectsAppProps) {
  const [activeFilter, setActiveFilter] = useState<"all" | ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<Project>(PROJECTS[0]);

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-terminal-bg text-ink-primary">
      {/* GNOME/Ubuntu-style Section Navigation Bar */}
      <div className="px-4 py-2 bg-aubergine-950/90 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div
          role="tablist"
          aria-label="Project categories"
          className="flex flex-wrap items-center gap-1"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-2.5 py-1 font-mono text-[11px] border transition-colors cursor-pointer ${
                  active
                    ? "bg-ubuntu-orange text-white border-ubuntu-orange font-bold"
                    : "bg-transparent text-ink-muted border-transparent hover:text-ink-primary hover:bg-white/5"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <span className="hidden sm:inline font-mono text-[10px] text-ink-muted">
          ~/projects
        </span>
      </div>

      {/* Main Launcher + Preview Split */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
        <ProjectLauncher
          projects={PROJECTS}
          activeFilter={activeFilter}
          selectedProjectId={selectedProject.id}
          onSelect={setSelectedProject}
          onOpen={onOpenProject}
        />

        <ProjectPreview project={selectedProject} onOpen={onOpenProject} />
      </div>
    </div>
  );
}
