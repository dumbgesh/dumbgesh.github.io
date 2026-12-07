"use client";

import { PROJECTS, getProjectById } from "@/data/projects";
import ProjectVisual from "@/components/projects/ProjectVisual";

interface ProjectDetailWindowProps {
  projectId: string;
  onBackToProjects: () => void;
  onSelectProject: (nextProjectId: string) => void;
}

export default function ProjectDetailWindow({
  projectId,
  onBackToProjects,
  onSelectProject,
}: ProjectDetailWindowProps) {
  const project = getProjectById(projectId);
  if (!project) return null;

  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject =
    currentIdx > 0 ? PROJECTS[currentIdx - 1] : PROJECTS[PROJECTS.length - 1];
  const nextProject =
    currentIdx < PROJECTS.length - 1 ? PROJECTS[currentIdx + 1] : PROJECTS[0];

  return (
    <article className="flex-1 min-h-0 flex flex-col bg-os-cream text-slate-800 overflow-y-auto os-scroll">
      {/* Top Project Navigation Bar */}
      <div className="px-5 py-2.5 bg-white/90 border-b border-slate-900/8 flex items-center justify-between gap-2 shrink-0 sticky top-0 z-10">
        <button
          type="button"
          onClick={onBackToProjects}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-os-yellow/75 hover:bg-os-yellow text-xs font-medium text-slate-900 transition-colors cursor-pointer"
        >
          <span aria-hidden="true">&larr;</span>
          <span>Back to Projects</span>
        </button>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject.id)}
            aria-label={`Previous project: ${prevProject.name}`}
            className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 border border-slate-900/10 text-xs text-slate-700 cursor-pointer"
          >
            &larr; Prev
          </button>
          <button
            type="button"
            onClick={() => onSelectProject(nextProject.id)}
            aria-label={`Next project: ${nextProject.name}`}
            className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 border border-slate-900/10 text-xs text-slate-700 cursor-pointer"
          >
            Next &rarr;
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-7 space-y-6 max-w-3xl">
        {/* 1, 2 & 3. Project Name, Introductory Statement & Short Summary */}
        <header className="space-y-2">
          <h1 className="font-sans font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
            {project.name}
          </h1>
          <p className="text-base font-medium text-slate-700 leading-relaxed">
            {project.tagline}
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            {project.shortDescription}
          </p>
        </header>

        {/* 4. Large Project Visual */}
        <div className="rounded-xl border border-slate-900/10 overflow-hidden bg-white shadow-xs">
          <ProjectVisual project={project} size="lg" />
        </div>

        {/* 5. Overview */}
        <section className="space-y-1.5">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
            Overview
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            {project.overview.what}
          </p>
        </section>

        {/* 6. Problem and Motivation */}
        <section className="space-y-1.5">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
            Problem &amp; Motivation
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            {project.overview.problem}
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            {project.overview.why}
          </p>
        </section>

        {/* 7. Approach and Implementation */}
        <section className="space-y-2">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
            Approach &amp; Implementation
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            {project.architecture.summary}
          </p>
          {project.architecture.components &&
            project.architecture.components.length > 0 && (
              <ul className="list-disc list-inside space-y-1 text-sm text-slate-700">
                {project.architecture.components.map((comp) => (
                  <li key={comp}>{comp}</li>
                ))}
              </ul>
            )}
        </section>

        {/* 8. Technologies and Skills Used */}
        <section className="space-y-2">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
            Technologies &amp; Skills
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {project.architecture.stack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-lg bg-white border border-slate-900/10 font-mono text-xs text-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* 9. Key Features or Findings */}
        <section className="space-y-2">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
            Key Features &amp; Findings
          </h2>
          <ul className="list-disc list-inside space-y-1 text-sm text-slate-700">
            {project.features.implemented.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          {project.features.planned && project.features.planned.length > 0 && (
            <div className="pt-1 space-y-1">
              <div className="font-mono text-[11px] font-semibold uppercase text-amber-700">
                Planned
              </div>
              <ul className="list-disc list-inside space-y-1 text-sm text-slate-500">
                {project.features.planned.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* 10. Challenges, Limitations & Learnings */}
        {project.challengesAndLearnings.length > 0 && (
          <section className="space-y-2">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
              Challenges, Limitations &amp; Learnings
            </h2>
            <ul className="list-disc list-inside space-y-1 text-sm text-slate-600">
              {project.challengesAndLearnings.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>
        )}

        {/* 11. Current Development Status */}
        <section className="space-y-2">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
            Current Development Status
          </h2>
          <div className="inline-block px-3 py-1 rounded-full bg-os-yellow border border-amber-300/70 text-xs font-semibold text-amber-950">
            {project.status}
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            {project.projectStatus.current}
          </p>
        </section>

        {/* 12 & 13. Repository Link & Live Demo Link (at the end) */}
        <footer className="pt-4 border-t border-slate-900/10 flex flex-wrap items-center gap-2.5">
          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
            >
              <span>GitHub Repository</span>
              <span aria-hidden="true">&#8599;</span>
            </a>
          )}

          {project.liveDemoUrl ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-os-orange hover:bg-orange-600 text-white text-xs font-semibold transition-colors"
            >
              <span>Live Demo</span>
              <span aria-hidden="true">&#8599;</span>
            </a>
          ) : (
            <span className="inline-flex items-center px-3.5 py-2 rounded-xl bg-white border border-slate-900/10 text-xs text-slate-500">
              Live demo unavailable
            </span>
          )}
        </footer>
      </div>
    </article>
  );
}
