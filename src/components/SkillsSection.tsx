"use client";

import { useState, useRef, useEffect } from "react";
import {
  SKILL_CLUSTERS,
  SKILL_NODES,
} from "@/data/skillsData";

export default function SkillsSection() {
  const [selectedClusterId, setSelectedClusterId] = useState<string | null>(null);
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Active cluster object
  const activeCluster = SKILL_CLUSTERS.find((c) => c.id === selectedClusterId) || null;

  // Skills in the active cluster (excluding the cluster hub node itself)
  const clusterSkills = activeCluster
    ? SKILL_NODES.filter(
      (n) => n.clusterId === activeCluster.id && n.tier !== "cluster"
    )
    : [];

  // Active skill object
  const activeSkill = clusterSkills.find((s) => s.id === selectedSkillId) || null;

  // When a cluster is selected, set the initial skill or leave open
  const handleSelectCluster = (clusterId: string) => {
    setSelectedClusterId(clusterId);
    // Find the first primary skill in that cluster to show immediate context
    const firstPrimary = SKILL_NODES.find(
      (n) => n.clusterId === clusterId && n.tier === "primary"
    );
    setSelectedSkillId(firstPrimary ? firstPrimary.id : null);
  };

  // Return to all clusters view
  const handleBackToOverview = () => {
    setSelectedClusterId(null);
    setSelectedSkillId(null);
  };

  // Keyboard accessibility: Escape returns to overview
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (selectedSkillId && selectedClusterId) {
          setSelectedSkillId(null);
        } else if (selectedClusterId) {
          handleBackToOverview();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedClusterId, selectedSkillId]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-label="Skills & Stack"
      className="py-12 sm:py-16 lg:py-20 border-b border-charcoal/15 bg-white"
    >
      <div className="layout-container">
        {/* =========================================================================
            SECTION INTRODUCTION: Clean, Editorial, Intentional
           ========================================================================= */}
        <div className="pb-8 sm:pb-10 border-b border-charcoal/15 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="section-eyebrow mb-2">
              <span>{"// 04"}</span>
              <span>SKILLS &amp; STACK</span>
            </div>

            <h2 className="type-h1 text-charcoal">
              Skills &amp;{" "}
              <span className="font-editorial-italic font-normal text-electric">
                Stack
              </span>
            </h2>
            <p className="font-editorial-italic text-base sm:text-lg text-slate-muted mt-1.5">
              &ldquo;Things I&apos;ve been learning and building.&rdquo;
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs sm:text-[13px] text-charcoal/80">
            <span className="text-electric font-bold select-none">&rarr;</span>
            <span className="font-semibold">Pick an area to explore.</span>
          </div>
        </div>

        {/* =========================================================================
            STATE 1: INITIAL OVERVIEW — FIVE SKILL CLUSTERS
           ========================================================================= */}
        {!activeCluster ? (
          <div className="pt-8 sm:pt-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {SKILL_CLUSTERS.map((cluster, idx) => {
                const count = SKILL_NODES.filter(
                  (n) => n.clusterId === cluster.id && n.tier !== "cluster"
                ).length;

                return (
                  <button
                    key={cluster.id}
                    type="button"
                    onClick={() => handleSelectCluster(cluster.id)}
                    className="group text-left p-6 sm:p-7 border border-charcoal/15 bg-white hover:border-electric transition-all duration-200 flex flex-col justify-between relative focus-visible:outline-2 focus-visible:outline-electric cursor-pointer shadow-xs"
                  >
                    {/* Top Marker: Index & Count */}
                    <div>
                      <div className="flex items-center justify-between text-xs font-mono text-slate-muted mb-4">
                        <span className="font-bold text-charcoal group-hover:text-electric transition-colors">
                          0{idx + 1} {"//"}
                        </span>
                        <span className="text-[11px] bg-charcoal/[0.04] px-2 py-0.5 border border-charcoal/10 group-hover:border-electric/30 transition-colors">
                          {count} skills
                        </span>
                      </div>

                      {/* Cluster Title */}
                      <h3 className="font-sans font-bold text-xl sm:text-2xl text-charcoal group-hover:text-electric transition-colors mb-2.5">
                        {cluster.label}
                      </h3>

                      {/* Tagline */}
                      <p className="type-caption text-slate-muted text-xs sm:text-[13px] leading-relaxed mb-6 font-mono">
                        {cluster.tagline}
                      </p>
                    </div>

                    {/* Bottom Action Affordance */}
                    <div className="pt-4 border-t border-charcoal/10 flex items-center justify-between font-mono text-xs text-slate-muted group-hover:text-charcoal transition-colors">
                      <span className="group-hover:text-electric font-medium">explore area</span>
                      <span className="text-electric font-bold transition-transform duration-200 group-hover:translate-x-1">
                        &rarr;
                      </span>
                    </div>
                  </button>
                );
              })}

              {/* Minimal Editorial Summary Tile to balance 3x2 grid */}
              <div className="p-6 sm:p-7 border border-dashed border-charcoal/20 bg-charcoal/[0.015] flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono text-slate-muted uppercase font-bold block mb-4">
                    Overview //
                  </span>
                  <p className="font-editorial-italic text-base text-charcoal/80 mb-3 leading-snug">
                    Spanning predictive intelligence, systems programming, and empirical risk analysis.
                  </p>
                  <p className="type-caption text-slate-muted text-xs leading-relaxed font-mono">
                    48 production tools and methodologies mapped across 5 core technical disciplines.
                  </p>
                </div>
                <div className="pt-4 border-t border-charcoal/10 text-[11px] font-mono text-slate-muted">
                  <span>ZERO ARBITRARY PERCENTAGES</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* =========================================================================
              STATE 2: CLUSTER EXPLORATION — REVEAL SKILLS & DETAILS
             ========================================================================= */
          <div className="pt-6 sm:pt-8 space-y-8 animate-in fade-in duration-200">
            {/* Cluster Navigation Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-charcoal/15">
              {/* Back to all clusters button */}
              <button
                type="button"
                onClick={handleBackToOverview}
                className="inline-flex items-center gap-2 font-mono text-xs font-bold text-slate-muted hover:text-charcoal transition-colors py-1.5 px-3 border border-charcoal/20 hover:border-charcoal bg-white cursor-pointer"
              >
                <span>&larr;</span>
                <span className="uppercase tracking-wider">All Areas</span>
              </button>

              {/* Quick Switcher among all 5 clusters */}
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="text-xs font-mono text-slate-muted mr-1 hidden sm:inline">
                  Switch:
                </span>
                {SKILL_CLUSTERS.map((c, i) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleSelectCluster(c.id)}
                    className={`px-2.5 py-1 text-xs font-mono transition-colors cursor-pointer border ${
                      c.id === activeCluster.id
                        ? "bg-charcoal text-white border-charcoal font-bold"
                        : "bg-white text-charcoal/80 border-charcoal/20 hover:border-charcoal hover:bg-charcoal/[0.02]"
                    }`}
                  >
                    0{i + 1} {c.label.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Cluster Title & Description */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-muted">
                <span className="font-bold text-charcoal">ACTIVE CLUSTER</span>
                <span>&bull;</span>
                <span className="text-electric">{clusterSkills.length} SKILLS</span>
              </div>
              <h3 className="font-sans font-black text-2xl sm:text-3xl text-charcoal">
                {activeCluster.label}
              </h3>
              <p className="font-editorial-italic text-sm sm:text-base text-slate-muted max-w-2xl">
                {activeCluster.tagline}
              </p>
            </div>

            {/* Collection of Skills */}
            <div>
              <span className="text-xs font-mono uppercase font-bold text-slate-muted tracking-wider block mb-3">
                Skills in this area (click to view details):
              </span>
              <div className="flex flex-wrap gap-2">
                {clusterSkills.map((skill) => {
                  const isSelected = skill.id === selectedSkillId;
                  const isPrimary = skill.tier === "primary";

                  return (
                    <button
                      key={skill.id}
                      type="button"
                      onClick={() =>
                        setSelectedSkillId((prev) => (prev === skill.id ? null : skill.id))
                      }
                      className={`px-3 py-1.5 font-mono text-xs sm:text-[13px] transition-all cursor-pointer border text-left flex items-center gap-2 ${
                        isSelected
                          ? "bg-electric text-white border-electric font-bold shadow-xs"
                          : isPrimary
                          ? "bg-white text-charcoal border-charcoal/30 hover:border-charcoal font-medium hover:bg-charcoal/[0.02]"
                          : "bg-charcoal/[0.03] text-charcoal/85 border-charcoal/15 hover:border-charcoal"
                      }`}
                    >
                      <span>{skill.label}</span>
                      {isPrimary && (
                        <span
                          className={`text-[9px] ${
                            isSelected ? "text-yellow" : "text-electric"
                          } select-none`}
                          title="Core Technology"
                        >
                          &bull;
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Skill Context Detail Area */}
            {activeSkill ? (
              <div className="border-l-2 border-electric bg-charcoal/[0.015] p-5 sm:p-6 space-y-3.5 animate-in fade-in duration-150">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-charcoal/10 pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider px-2 py-0.5 bg-electric text-white">
                      {activeSkill.tier === "primary" ? "Core Technology" : "Applied Method"}
                    </span>
                    <h4 className="font-sans font-bold text-lg sm:text-xl text-charcoal">
                      {activeSkill.label}
                    </h4>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedSkillId(null)}
                    className="text-xs font-mono text-slate-muted hover:text-charcoal cursor-pointer"
                  >
                    &times; Close details
                  </button>
                </div>

                {/* Factual Description */}
                <p className="type-body text-charcoal text-xs sm:text-sm leading-relaxed max-w-3xl">
                  {activeSkill.description}
                </p>

                {/* Related Projects */}
                <div className="pt-2 border-t border-charcoal/10 flex flex-wrap items-center gap-2 text-xs font-mono">
                  <span className="font-bold text-slate-muted uppercase">Applied in:</span>
                  {activeSkill.projects && activeSkill.projects.length > 0 ? (
                    <span className="text-electric font-semibold">
                      {activeSkill.projects.join(" \u2022 ")}
                    </span>
                  ) : (
                    <span className="text-slate-muted">
                      Foundational domain methodology &amp; toolchain
                    </span>
                  )}
                </div>
              </div>
            ) : (
              <div className="p-4 border border-dashed border-charcoal/20 text-xs font-mono text-slate-muted">
                <span>Click any skill above to view factual technical context and applied projects.</span>
              </div>
            )}
          </div>
        )}

        {/* Minimal Editorial Footer Note */}
        <div className="pt-8 sm:pt-10 flex flex-wrap items-center justify-between text-xs font-mono text-slate-muted gap-4">
          <span>5 SKILL CLUSTERS &bull; 48 APPROVED TECHNOLOGIES</span>
          <span>PROGRESSIVE EXPLORATION</span>
        </div>
      </div>
    </section>
  );
}
