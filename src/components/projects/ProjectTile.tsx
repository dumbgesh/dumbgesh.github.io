"use client";

import { PROJECT_ACCENT_TOKENS, type Project } from "@/types/project";

interface ProjectTileProps {
  project: Project;
  isSelected: boolean;
  variant: "featured" | "experimental" | "compact";
  onSelect: (project: Project) => void;
  onOpen: (project: Project) => void;
}

export default function ProjectTile({
  project,
  isSelected,
  variant,
  onSelect,
  onOpen,
}: ProjectTileProps) {
  const accent = PROJECT_ACCENT_TOKENS[project.accent];

  const baseBorder =
    variant === "experimental"
      ? "border-dashed border-white/20"
      : "border-white/12";

  const paddingClass =
    variant === "featured"
      ? "p-3.5"
      : variant === "experimental"
        ? "p-3"
        : "p-2.5";

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      onDoubleClick={() => onOpen(project)}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          onOpen(project);
        }
      }}
      aria-pressed={isSelected}
      className={`group w-full text-left border transition-colors cursor-pointer flex flex-col justify-between gap-2 ${paddingClass} ${
        isSelected
          ? `bg-aubergine-800 ${accent.border} text-white`
          : `bg-aubergine-950/75 ${baseBorder} text-ink-primary hover:bg-aubergine-800/60 hover:border-white/25`
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-2 h-2 shrink-0 ${accent.dotBg}`}
            aria-hidden="true"
          />
          <span className="font-sans font-bold text-xs sm:text-sm truncate">
            {project.name}
          </span>
        </div>
        <span
          className={`shrink-0 font-mono text-[10px] px-1.5 py-0.5 border ${accent.border} ${accent.softBg} ${accent.text}`}
        >
          {project.status}
        </span>
      </div>

      <p className="font-mono text-[11px] text-ink-muted leading-relaxed line-clamp-2">
        {project.shortDescription}
      </p>

      {variant === "featured" && (
        <div className="flex flex-wrap gap-1 pt-0.5">
          {project.architecture.stack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="font-mono text-[10px] px-1.5 py-0.5 bg-white/5 border border-white/10 text-ink-muted"
            >
              {tech}
            </span>
          ))}
        </div>
      )}
    </button>
  );
}
