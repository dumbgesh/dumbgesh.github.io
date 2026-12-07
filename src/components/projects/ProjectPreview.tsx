"use client";

import { PROJECT_ACCENT_TOKENS, type Project } from "@/types/project";

interface ProjectPreviewProps {
  project: Project;
  onOpen: (project: Project) => void;
}

export default function ProjectPreview({
  project,
  onOpen,
}: ProjectPreviewProps) {
  const accent = PROJECT_ACCENT_TOKENS[project.accent];

  return (
    <aside
      aria-label="Selected Project Preview"
      className="flex flex-col justify-between gap-4 p-4 bg-aubergine-950/90 border-t lg:border-t-0 lg:border-l border-white/12 lg:w-72 shrink-0"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`w-2.5 h-2.5 shrink-0 ${accent.dotBg}`}
              aria-hidden="true"
            />
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              Preview
            </span>
          </div>
          <span
            className={`font-mono text-[10px] px-1.5 py-0.5 border ${accent.border} ${accent.softBg} ${accent.text}`}
          >
            {project.status}
          </span>
        </div>

        <div>
          <h3 className="font-sans font-bold text-base text-ink-primary">
            {project.name}
          </h3>
          <p className="font-mono text-xs text-ink-muted mt-1 leading-relaxed">
            {project.tagline}
          </p>
        </div>

        <p className="font-mono text-[11px] text-ink-primary/85 leading-relaxed">
          {project.overview.what}
        </p>

        <div className="space-y-1.5 pt-1">
          <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
            Stack
          </div>
          <div className="flex flex-wrap gap-1">
            {project.architecture.stack.map((item) => (
              <span
                key={item}
                className="font-mono text-[10px] px-1.5 py-0.5 bg-white/5 border border-white/10 text-ink-muted"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-2 pt-3 border-t border-white/10">
        <button
          type="button"
          onClick={() => onOpen(project)}
          className="w-full py-2 px-3 bg-ubuntu-orange hover:bg-ubuntu-orange/90 text-white font-mono text-xs font-bold transition-colors cursor-pointer text-center"
        >
          Open Project Window
        </button>
        <p className="font-mono text-[10px] text-ink-muted text-center">
          Double-click or press Enter on any tile
        </p>
      </div>
    </aside>
  );
}
