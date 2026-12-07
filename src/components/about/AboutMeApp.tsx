"use client";

import { useState } from "react";
import { ABOUT_ME_DATA } from "@/data/aboutMe";

type AboutSectionId =
  | "introduction"
  | "journey"
  | "interests"
  | "exploring"
  | "experience"
  | "philosophy";

const SECTIONS: { id: AboutSectionId; index: string; label: string }[] = [
  { id: "introduction", index: "01", label: "Introduction" },
  { id: "journey", index: "02", label: "My Journey" },
  { id: "interests", index: "03", label: "Interests" },
  { id: "exploring", index: "04", label: "Currently Exploring" },
  { id: "experience", index: "05", label: "Experience" },
  { id: "philosophy", index: "06", label: "Philosophy" },
];

export default function AboutMeApp() {
  const [activeSection, setActiveSection] =
    useState<AboutSectionId>("introduction");

  const data = ABOUT_ME_DATA;

  const scrollToSection = (id: AboutSectionId) => {
    setActiveSection(id);
    const el = document.getElementById(`about-section-${id}`);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col md:flex-row bg-terminal-bg text-ink-primary overflow-hidden">
      {/* GNOME-style Left Navigation Sidebar (Top strip on mobile) */}
      <nav
        aria-label="About Me sections"
        className="md:w-52 shrink-0 bg-aubergine-950/90 border-b md:border-b-0 md:border-r border-white/10 p-2 md:p-3 flex md:flex-col gap-1 overflow-x-auto md:overflow-y-auto"
      >
        <div className="hidden md:block px-2 pb-2 mb-1 border-b border-white/10">
          <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
            User Profile
          </div>
          <div className="font-sans font-bold text-sm text-white truncate mt-0.5">
            {data.name}
          </div>
          <div className="font-mono text-[11px] text-ubuntu-orange">
            @{data.handle}
          </div>
        </div>

        {SECTIONS.map((sec) => {
          const isSelected = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              aria-current={isSelected ? "true" : undefined}
              className={`shrink-0 flex items-center gap-2 px-2.5 py-1.5 text-left font-mono text-[11px] border transition-colors cursor-pointer ${
                isSelected
                  ? "bg-ubuntu-orange text-white border-ubuntu-orange font-bold"
                  : "bg-transparent text-ink-muted border-transparent hover:text-ink-primary hover:bg-white/5"
              }`}
            >
              <span className="text-[10px] opacity-80">{sec.index}</span>
              <span className="whitespace-nowrap">{sec.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Main Scrollable Content */}
      <article className="flex-1 min-h-0 overflow-y-auto terminal-scroll p-4 sm:p-6">
        <div className="max-w-2xl space-y-6">
          {/* Header Identity */}
          <header className="space-y-2 pb-4 border-b border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 bg-ubuntu-orange shrink-0"
                  aria-hidden="true"
                />
                <h1 className="font-sans font-bold text-xl sm:text-2xl text-white tracking-tight">
                  {data.name}
                </h1>
              </div>
              <span className="font-mono text-[10px] px-2 py-0.5 bg-aubergine-800 border border-white/15 text-ink-muted">
                {data.location}
              </span>
            </div>
            <p className="font-mono text-xs text-ubuntu-amber">{data.role}</p>
          </header>

          {/* 01 — Introduction */}
          <section
            id="about-section-introduction"
            className="space-y-2.5 scroll-mt-4"
          >
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ubuntu-orange">
              01 &mdash; Introduction
            </h2>
            <p className="font-sans font-medium text-sm text-white leading-relaxed">
              {data.introduction.headline}
            </p>
            <div className="space-y-2 text-xs sm:text-[13px] text-ink-primary/85 leading-relaxed">
              {data.introduction.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>

          {/* 02 — My Journey */}
          <section
            id="about-section-journey"
            className="space-y-3 pt-4 border-t border-white/10 scroll-mt-4"
          >
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ubuntu-orange">
              02 &mdash; My Journey
            </h2>
            <ol className="space-y-3 border-l border-white/15 pl-4 ml-1">
              {data.journey.map((item) => (
                <li key={item.id} className="relative space-y-1">
                  <span
                    className={`absolute -left-[21px] top-1.5 w-2 h-2 ${
                      item.isPlaceholder ? "bg-ink-muted/60" : "bg-ubuntu-orange"
                    }`}
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-sans font-bold text-xs sm:text-sm text-white">
                      {item.title}
                    </span>
                    <span className="font-mono text-[10px] text-ubuntu-amber">
                      {item.period}
                    </span>
                  </div>
                  <div className="font-mono text-[11px] text-ink-muted">
                    {item.organization}
                  </div>
                  <p
                    className={`text-xs leading-relaxed ${
                      item.isPlaceholder
                        ? "text-ink-muted italic"
                        : "text-ink-primary/85"
                    }`}
                  >
                    {item.summary}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* 03 — Interests */}
          <section
            id="about-section-interests"
            className="space-y-2.5 pt-4 border-t border-white/10 scroll-mt-4"
          >
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ubuntu-orange">
              03 &mdash; Interests
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {data.interests.map((interest) => (
                <div
                  key={interest}
                  className="px-3 py-2 bg-aubergine-950/75 border border-white/12 font-mono text-xs text-ink-primary"
                >
                  {interest}
                </div>
              ))}
            </div>
          </section>

          {/* 04 — Currently Exploring */}
          <section
            id="about-section-exploring"
            className="space-y-2.5 pt-4 border-t border-white/10 scroll-mt-4"
          >
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ubuntu-orange">
              04 &mdash; Currently Exploring
            </h2>
            <ul className="space-y-1.5 list-disc list-inside text-xs sm:text-[13px] text-ink-primary/90">
              {data.currentlyExploring.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          {/* 05 — Experience */}
          <section
            id="about-section-experience"
            className="space-y-3 pt-4 border-t border-white/10 scroll-mt-4"
          >
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ubuntu-orange">
              05 &mdash; Experience
            </h2>
            <div className="space-y-3">
              {data.experience.map((exp) => (
                <div
                  key={exp.id}
                  className={`p-3 bg-aubergine-950/75 border ${
                    exp.isPlaceholder
                      ? "border-dashed border-white/20"
                      : "border-white/12"
                  } space-y-1.5`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-sans font-bold text-xs sm:text-sm text-white">
                      {exp.role}
                    </span>
                    <span className="font-mono text-[10px] text-ink-muted">
                      {exp.period}
                    </span>
                  </div>
                  <div className="font-mono text-[11px] text-ubuntu-amber">
                    {exp.organization}
                  </div>
                  <ul className="space-y-1 list-disc list-inside text-xs text-ink-muted">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* 06 — Philosophy */}
          <section
            id="about-section-philosophy"
            className="space-y-2.5 pt-4 border-t border-white/10 scroll-mt-4"
          >
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ubuntu-orange">
              06 &mdash; Philosophy
            </h2>
            <p className="text-xs sm:text-[13px] text-white leading-relaxed">
              {data.philosophy.summary}
            </p>
            <ul className="space-y-1 list-disc list-inside text-xs text-ink-primary/85">
              {data.philosophy.principles.map((pr) => (
                <li key={pr}>{pr}</li>
              ))}
            </ul>
          </section>
        </div>
      </article>
    </div>
  );
}
