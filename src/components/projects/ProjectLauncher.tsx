"use client";

import ProjectTile from "./ProjectTile";
import type { Project, ProjectCategory } from "@/types/project";

interface ProjectLauncherProps {
  projects: Project[];
  activeFilter: "all" | ProjectCategory;
  selectedProjectId: string;
  onSelect: (project: Project) => void;
  onOpen: (project: Project) => void;
}

export default function ProjectLauncher({
  projects,
  activeFilter,
  selectedProjectId,
  onSelect,
  onOpen,
}: ProjectLauncherProps) {
  const featured = projects.filter((p) => p.category === "featured");
  const uncooked = projects.filter((p) => p.category === "uncooked-dishes");
  const more = projects.filter((p) => p.category === "more");

  return (
    <div className="flex-1 p-4 sm:p-5 overflow-y-auto terminal-scroll space-y-6">
      {(activeFilter === "all" || activeFilter === "featured") && (
        <section aria-labelledby="section-featured" className="space-y-3">
          <div className="flex items-baseline justify-between border-b border-white/10 pb-1.5">
            <h2
              id="section-featured"
              className="font-mono text-xs font-bold uppercase tracking-wider text-ubuntu-orange"
            >
              Featured Projects
            </h2>
            <span className="font-mono text-[10px] text-ink-muted">
              {featured.length} items
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {featured.map((proj) => (
              <ProjectTile
                key={proj.id}
                project={proj}
                variant="featured"
                isSelected={selectedProjectId === proj.id}
                onSelect={onSelect}
                onOpen={onOpen}
              />
            ))}
          </div>
        </section>
      )}

      {(activeFilter === "all" || activeFilter === "uncooked-dishes") && (
        <section aria-labelledby="section-uncooked" className="space-y-3">
          <div className="flex items-baseline justify-between border-b border-dashed border-white/15 pb-1.5">
            <div className="flex items-center gap-2">
              <h2
                id="section-uncooked"
                className="font-mono text-xs font-bold uppercase tracking-wider text-ubuntu-amber"
              >
                Uncooked Dishes
              </h2>
              <span className="font-mono text-[10px] px-1.5 py-0.5 bg-amber-500/10 border border-amber-400/30 text-amber-300">
                experimental / unfinished
              </span>
            </div>
            <span className="font-mono text-[10px] text-ink-muted">
              {uncooked.length} items
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {uncooked.map((proj) => (
              <ProjectTile
                key={proj.id}
                project={proj}
                variant="experimental"
                isSelected={selectedProjectId === proj.id}
                onSelect={onSelect}
                onOpen={onOpen}
              />
            ))}
          </div>
        </section>
      )}

      {(activeFilter === "all" || activeFilter === "more") && (
        <section aria-labelledby="section-more" className="space-y-3">
          <div className="flex items-baseline justify-between border-b border-white/10 pb-1.5">
            <h2
              id="section-more"
              className="font-mono text-xs font-bold uppercase tracking-wider text-ink-primary"
            >
              More Projects
            </h2>
            <span className="font-mono text-[10px] text-ink-muted">
              {more.length} items
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {more.map((proj) => (
              <ProjectTile
                key={proj.id}
                project={proj}
                variant="compact"
                isSelected={selectedProjectId === proj.id}
                onSelect={onSelect}
                onOpen={onOpen}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
