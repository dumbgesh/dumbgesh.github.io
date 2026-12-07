"use client";

import ProjectSection from "./ProjectSection";
import { PROJECT_ACCENT_TOKENS, type Project } from "@/types/project";

interface ProjectWindowProps {
  project: Project;
  onBackToProjects: () => void;
}

export default function ProjectWindow({
  project,
  onBackToProjects,
}: ProjectWindowProps) {
  const accent = PROJECT_ACCENT_TOKENS[project.accent];

  return (
    <article className="flex-1 min-h-0 flex flex-col bg-terminal-bg text-ink-primary overflow-y-auto terminal-scroll">
      <div className="p-4 sm:p-6 space-y-5 max-w-3xl">
        {/* Top Action + Accent Bar */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBackToProjects}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/5 hover:bg-white/10 border border-white/15 font-mono text-[11px] text-ink-primary transition-colors cursor-pointer"
          >
            <span aria-hidden="true">&larr;</span>
            <span>Projects</span>
          </button>

          <span
            className={`font-mono text-[10px] px-2 py-0.5 border ${accent.border} ${accent.softBg} ${accent.text}`}
          >
            {project.status}
          </span>
        </div>

        {/* Header */}
        <header className="space-y-2 pb-2">
          <div className="flex items-center gap-2.5">
            <span
              className={`w-3 h-3 shrink-0 ${accent.dotBg}`}
              aria-hidden="true"
            />
            <h2 className="font-sans font-bold text-xl sm:text-2xl text-white tracking-tight">
              {project.name}
            </h2>
          </div>
          <p className="font-mono text-xs sm:text-sm text-ink-muted leading-relaxed">
            {project.tagline}
          </p>
          {project.isPlaceholder && (
            <div className="p-2.5 bg-amber-500/10 border border-dashed border-amber-400/40 font-mono text-[11px] text-amber-200">
              Experimental / Unfinished — editable placeholder until verified project details are added.
            </div>
          )}
        </header>

        {/* 01 — Overview */}
        <ProjectSection index="01" title="Overview" accent={project.accent}>
          <div className="space-y-2">
            <p>
              <span className="font-mono text-[11px] text-ink-muted uppercase mr-1.5">
                What:
              </span>
              {project.overview.what}
            </p>
            <p>
              <span className="font-mono text-[11px] text-ink-muted uppercase mr-1.5">
                Problem:
              </span>
              {project.overview.problem}
            </p>
            <p>
              <span className="font-mono text-[11px] text-ink-muted uppercase mr-1.5">
                Why:
              </span>
              {project.overview.why}
            </p>
          </div>
        </ProjectSection>

        {/* 02 — Features */}
        <ProjectSection index="02" title="Features" accent={project.accent}>
          <div className="space-y-3">
            <div>
              <div className="font-mono text-[11px] text-ink-muted uppercase mb-1.5">
                Implemented
              </div>
              <ul className="space-y-1 list-disc list-inside text-ink-primary/90">
                {project.features.implemented.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {project.features.planned && project.features.planned.length > 0 && (
              <div>
                <div className="font-mono text-[11px] text-ubuntu-amber uppercase mb-1.5">
                  Planned
                </div>
                <ul className="space-y-1 list-disc list-inside text-ink-muted">
                  {project.features.planned.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </ProjectSection>

        {/* 03 — Technical Architecture */}
        <ProjectSection
          index="03"
          title="Technical Architecture"
          accent={project.accent}
        >
          <p>{project.architecture.summary}</p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.architecture.stack.map((tech) => (
              <span
                key={tech}
                className={`font-mono text-[11px] px-2 py-0.5 border ${accent.border} ${accent.softBg} ${accent.text}`}
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="font-mono text-[11px] text-ink-muted">
            Languages: {project.architecture.languages.join(", ")}
          </div>

          {project.architecture.components &&
            project.architecture.components.length > 0 && (
              <ul className="space-y-1 list-disc list-inside text-ink-primary/85 pt-1">
                {project.architecture.components.map((comp) => (
                  <li key={comp}>{comp}</li>
                ))}
              </ul>
            )}
        </ProjectSection>

        {/* 04 — Challenges and Learnings */}
        <ProjectSection
          index="04"
          title="Challenges and Learnings"
          accent={project.accent}
        >
          <ul className="space-y-1.5 list-disc list-inside">
            {project.challengesAndLearnings.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </ProjectSection>

        {/* 05 — Project Status */}
        <ProjectSection
          index="05"
          title="Project Status"
          accent={project.accent}
        >
          <div className="space-y-2">
            <div>
              <span className="font-mono text-[11px] text-ink-muted uppercase mr-1.5">
                Current:
              </span>
              <span>{project.projectStatus.current}</span>
            </div>

            {project.projectStatus.completed.length > 0 && (
              <div>
                <div className="font-mono text-[11px] text-ink-muted uppercase mb-1">
                  Completed Work
                </div>
                <ul className="space-y-1 list-disc list-inside text-ink-primary/90">
                  {project.projectStatus.completed.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {project.projectStatus.future &&
              project.projectStatus.future.length > 0 && (
                <div>
                  <div className="font-mono text-[11px] text-ubuntu-amber uppercase mb-1">
                    Future Plans
                  </div>
                  <ul className="space-y-1 list-disc list-inside text-ink-muted">
                    {project.projectStatus.future.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
          </div>
        </ProjectSection>

        {/* Footer — Explore the Project */}
        <footer className="pt-4 border-t border-white/15 space-y-2.5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
            Explore the Project
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {project.repositoryUrl ? (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 bg-aubergine-800 hover:bg-ubuntu-orange border border-white/20 hover:border-ubuntu-orange font-mono text-xs font-bold text-white transition-colors"
              >
                <span>GitHub Repository</span>
                <span aria-hidden="true">&#8599;</span>
              </a>
            ) : (
              <span className="inline-flex items-center px-3.5 py-2 bg-white/5 border border-white/10 font-mono text-xs text-ink-muted">
                Repository unavailable
              </span>
            )}

            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-3.5 py-2 border ${accent.border} ${accent.softBg} hover:bg-ubuntu-orange hover:border-ubuntu-orange hover:text-white font-mono text-xs font-bold ${accent.text} transition-colors`}
              >
                <span>Live Demo</span>
                <span aria-hidden="true">&#8599;</span>
              </a>
            ) : (
              <span className="inline-flex items-center px-3.5 py-2 bg-white/5 border border-white/10 font-mono text-xs text-ink-muted">
                Live demo unavailable
              </span>
            )}
          </div>
        </footer>
      </div>
    </article>
  );
}
