"use client";

import { useState, useRef, useEffect, useMemo, useCallback } from "react";
import {
  SKILL_CLUSTERS,
  SKILL_NODES,
  SKILL_EDGES,
  SkillNode,
} from "@/data/skillsData";

export default function SkillsSection() {
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [selectedClusterFilter, setSelectedClusterFilter] = useState<string>("all");
  const containerRef = useRef<HTMLDivElement>(null);

  // The effectively highlighted node: hovered if present, else pinned activeNodeId, else default to 'hub-ai-ml' for subtle guidance
  const effectiveNodeId = hoveredNodeId || activeNodeId;

  // Active node data object
  const activeNode = useMemo(() => {
    if (!effectiveNodeId) return null;
    return SKILL_NODES.find((n) => n.id === effectiveNodeId) || null;
  }, [effectiveNodeId]);

  // Set of connected node IDs (including the node itself)
  const connectedNodeIds = useMemo(() => {
    if (!effectiveNodeId) return new Set<string>();
    const ids = new Set<string>([effectiveNodeId]);
    for (const edge of SKILL_EDGES) {
      if (edge.source === effectiveNodeId) ids.add(edge.target);
      if (edge.target === effectiveNodeId) ids.add(edge.source);
    }
    return ids;
  }, [effectiveNodeId]);

  // Connected skills for display in the information panel
  const connectedSkills = useMemo(() => {
    if (!activeNode) return [];
    return SKILL_NODES.filter(
      (n) => n.id !== activeNode.id && connectedNodeIds.has(n.id)
    );
  }, [activeNode, connectedNodeIds]);

  // Check if an edge is active
  const isEdgeConnected = useCallback(
    (source: string, target: string) => {
      if (!effectiveNodeId) return false;
      return (
        (source === effectiveNodeId && connectedNodeIds.has(target)) ||
        (target === effectiveNodeId && connectedNodeIds.has(source))
      );
    },
    [effectiveNodeId, connectedNodeIds]
  );

  // Filter check
  const isNodeInFilter = useCallback(
    (node: SkillNode) => {
      if (selectedClusterFilter === "all") return true;
      return node.clusterId === selectedClusterFilter;
    },
    [selectedClusterFilter]
  );

  // Toggle selection on click
  const handleNodeClick = (nodeId: string) => {
    setActiveNodeId((prev) => (prev === nodeId ? null : nodeId));
  };

  // Reset selection
  const handleReset = () => {
    setActiveNodeId(null);
    setHoveredNodeId(null);
    setSelectedClusterFilter("all");
  };

  // Click outside to clear active selection
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setActiveNodeId(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  // Keyboard Escape to clear selection
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveNodeId(null);
        setHoveredNodeId(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section
      id="skills"
      aria-label="Skills & Stack Knowledge Network"
      className="py-10 sm:py-14 lg:py-16 border-b border-charcoal/15 bg-white select-none"
    >
      <div className="layout-container" ref={containerRef}>
        {/* =========================================================================
            SECTION HEADER: Quirky, Minimal, Strategic
           ========================================================================= */}
        <div className="pb-6 sm:pb-8 border-b border-charcoal/15 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-electric font-mono text-xs sm:text-[13px] font-bold uppercase tracking-widest">
                {"// 04 \u2022 KNOWLEDGE GRAPH & WORKING STACK"}
              </span>
              <span className="sticker-tag text-[10px] sm:text-xs px-2 py-0.5">
                Connected Topology
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-[3.75rem] font-sans font-black tracking-tight text-charcoal leading-[1.05]">
              Skills &amp;{" "}
              <span className="font-editorial-italic font-normal text-electric">
                Interactive Graph
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-1.5">
            <p className="type-caption text-slate-muted max-w-md text-xs sm:text-sm lg:text-[15px] font-mono leading-relaxed md:text-right">
              Five interconnected clusters mapping AI/ML engineering, software systems, data science, and empirical research.
            </p>
            <div className="text-[11px] font-mono text-charcoal/70 flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-electric animate-pulse" />
              <span>Hover or tap nodes to trace relationships</span>
            </div>
          </div>
        </div>

        {/* =========================================================================
            FILTER & CONTROLS TOOLBAR
           ========================================================================= */}
        <div className="pt-5 pb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span className="text-xs sm:text-[13px] font-mono uppercase font-bold text-slate-muted mr-1">
              Focus:
            </span>
            <button
              type="button"
              onClick={() => setSelectedClusterFilter("all")}
              className={`px-2.5 sm:px-3 py-1 text-xs sm:text-[13px] font-mono transition-all border ${
                selectedClusterFilter === "all"
                  ? "bg-charcoal text-white border-charcoal font-bold"
                  : "bg-white text-charcoal/80 border-charcoal/20 hover:border-charcoal hover:bg-charcoal/[0.03]"
              }`}
            >
              All (5 Clusters)
            </button>
            {SKILL_CLUSTERS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedClusterFilter(c.id)}
                className={`px-2.5 sm:px-3 py-1 text-xs sm:text-[13px] font-mono transition-all border ${
                  selectedClusterFilter === c.id
                    ? "bg-electric text-white border-electric font-bold"
                    : "bg-white text-charcoal/80 border-charcoal/20 hover:border-charcoal hover:bg-charcoal/[0.03]"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {(activeNodeId || selectedClusterFilter !== "all") && (
            <button
              type="button"
              onClick={handleReset}
              className="px-2.5 py-1 text-xs font-mono font-semibold text-slate-muted hover:text-charcoal border border-dashed border-charcoal/30 hover:border-charcoal transition-colors inline-flex items-center gap-1.5 bg-white"
            >
              <span>&times; Reset View</span>
            </button>
          )}
        </div>

        {/* =========================================================================
            DESKTOP VIEW: INTERACTIVE SVG EDITORIAL CONSTELLATION
           ========================================================================= */}
        <div className="hidden md:block relative border border-charcoal/20 bg-[#FAF9F6] p-3 sm:p-5 overflow-hidden shadow-xs">
          {/* Subtle Grid Canvas Watermark */}
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(#171717 1px, transparent 1px), linear-gradient(90deg, #171717 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          {/* Quirky Top-Right Corner Label */}
          <div className="absolute top-3 right-4 font-mono text-[10px] text-slate-muted pointer-events-none flex items-center gap-1.5">
            <span className="font-editorial-italic text-charcoal">fig. 04</span>
            <span>&bull;</span>
            <span>53 NODES &bull; INTERCONNECTED ARCHITECTURE</span>
          </div>

          <svg
            viewBox="0 0 1080 500"
            className="w-full h-[470px] select-none"
            aria-label="Interactive Skill Network"
          >
            {/* Edges Layer */}
            <g className="edges" role="presentation">
              {SKILL_EDGES.map((edge, idx) => {
                const sourceNode = SKILL_NODES.find((n) => n.id === edge.source);
                const targetNode = SKILL_NODES.find((n) => n.id === edge.target);
                if (!sourceNode || !targetNode) return null;

                const active = isEdgeConnected(edge.source, edge.target);
                const inFilter =
                  selectedClusterFilter === "all" ||
                  sourceNode.clusterId === selectedClusterFilter ||
                  targetNode.clusterId === selectedClusterFilter;

                // Color calculation: active turns electric blue (or yellow for cross research), inactive is subtle charcoal hairline
                const strokeColor = active
                  ? edge.isCrossCluster
                    ? "#315BFF"
                    : "#315BFF"
                  : "#171717";
                const strokeWidth = active ? 2.4 : edge.isCrossCluster ? 1.2 : 0.9;
                const opacity = inFilter
                  ? active
                    ? 0.95
                    : effectiveNodeId
                    ? 0.05
                    : edge.isCrossCluster
                    ? 0.18
                    : 0.12
                  : 0.03;

                return (
                  <line
                    key={`${edge.source}-${edge.target}-${idx}`}
                    x1={sourceNode.x}
                    y1={sourceNode.y}
                    x2={targetNode.x}
                    y2={targetNode.y}
                    stroke={strokeColor}
                    strokeWidth={strokeWidth}
                    strokeDasharray={
                      edge.isCrossCluster
                        ? "4 3"
                        : sourceNode.tier === "cluster" || targetNode.tier === "cluster"
                        ? undefined
                        : undefined
                    }
                    opacity={opacity}
                    className="transition-all duration-200"
                  />
                );
              })}
            </g>

            {/* Nodes Layer */}
            <g className="nodes" role="group">
              {SKILL_NODES.map((node) => {
                const isSelected = activeNodeId === node.id;
                const isHovered = hoveredNodeId === node.id;
                const isConnected = connectedNodeIds.has(node.id);
                const inFilter = isNodeInFilter(node);

                // Opacity logic
                let opacity = 1;
                if (!inFilter) {
                  opacity = 0.12;
                } else if (effectiveNodeId) {
                  opacity = isConnected ? 1 : 0.22;
                }

                // Styling based on tier
                const isClusterHub = node.tier === "cluster";
                const isPrimary = node.tier === "primary";

                const radius = isClusterHub ? 15 : isPrimary ? 6.5 : 4.5;
                const strokeWidth = isClusterHub ? 2.5 : isPrimary ? 1.5 : 1;

                // Fill color
                let fill = "#FFFFFF";
                let stroke = "#171717";
                if (isSelected || isHovered) {
                  fill = isClusterHub ? "#315BFF" : "#315BFF";
                  stroke = "#315BFF";
                } else if (isConnected && effectiveNodeId) {
                  fill = isClusterHub ? "#FFD84D" : "#FFD84D";
                  stroke = "#171717";
                } else if (isClusterHub) {
                  fill = "#171717";
                  stroke = "#171717";
                }

                // Label styling
                const labelColor =
                  isSelected || isHovered
                    ? "#315BFF"
                    : isConnected && effectiveNodeId
                    ? "#171717"
                    : isClusterHub
                    ? "#171717"
                    : "#475569";
                const labelFontWeight = isClusterHub
                  ? "700"
                  : isSelected || isHovered || isConnected
                  ? "600"
                  : isPrimary
                  ? "500"
                  : "400";

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={() => handleNodeClick(node.id)}
                    onMouseEnter={() => setHoveredNodeId(node.id)}
                    onMouseLeave={() => setHoveredNodeId(null)}
                    className="cursor-pointer focus:outline-hidden"
                    tabIndex={0}
                    role="button"
                    aria-label={`Skill: ${node.label}, Cluster: ${node.clusterId}`}
                    aria-pressed={isSelected}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleNodeClick(node.id);
                      }
                    }}
                    opacity={opacity}
                  >
                    {/* Outer halo for cluster hubs or active nodes */}
                    {(isClusterHub || isSelected || isHovered) && (
                      <circle
                        r={isClusterHub ? 25 : 14}
                        fill={isSelected || isHovered ? "#315BFF" : "#171717"}
                        fillOpacity={isSelected || isHovered ? 0.16 : 0.05}
                        className="transition-all duration-300"
                      />
                    )}

                    {/* Node Core Shape */}
                    <circle
                      r={radius}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={strokeWidth}
                      className="transition-all duration-200"
                    />

                    {/* Center Dot for Cluster Hubs */}
                    {isClusterHub && (
                      <circle
                        r={4}
                        fill={isSelected || isHovered ? "#FFFFFF" : "#FFD84D"}
                      />
                    )}

                    {/* Label */}
                    <text
                      dy={isClusterHub ? 28 : node.y < 120 ? -10 : 16}
                      textAnchor="middle"
                      fill={labelColor}
                      fontWeight={labelFontWeight}
                      className={`font-mono transition-all duration-200 pointer-events-none select-none ${
                        isClusterHub
                          ? "text-[11px] sm:text-xs tracking-tight"
                          : isPrimary
                          ? "text-[10px] tracking-tight"
                          : "text-[9px] tracking-tight"
                      }`}
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>

          {/* =========================================================================
              COMPACT INFORMATION PANEL (Desktop Bottom Ribbon / Inspector)
             ========================================================================= */}
          <div className="mt-2 pt-3 border-t border-charcoal/15 bg-white p-3.5 sm:p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            {activeNode ? (
              <div className="flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 bg-electric text-white">
                    {activeNode.tier === "cluster" ? "Cluster Hub" : "Active Skill"}
                  </span>
                  <span className="font-sans font-bold text-base sm:text-lg text-charcoal">
                    {activeNode.label}
                  </span>
                  <span className="text-slate-muted text-xs font-mono">
                    [{SKILL_CLUSTERS.find((c) => c.id === activeNode.clusterId)?.label}]
                  </span>
                  {activeNode.tier === "primary" && (
                    <span className="text-[10px] font-mono text-charcoal/70 bg-charcoal/[0.04] px-1.5 py-0.5 border border-charcoal/10">
                      Core Technology
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-charcoal/90 leading-relaxed font-sans max-w-4xl">
                  {activeNode.description}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono pt-1 border-t border-charcoal/10">
                  {activeNode.projects && activeNode.projects.length > 0 && (
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-slate-muted">Applied In:</span>
                      <span className="text-electric font-semibold">
                        {activeNode.projects.join(" \u2022 ")}
                      </span>
                    </div>
                  )}

                  {connectedSkills.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1 text-[11px] text-slate-muted">
                      <span className="font-bold text-charcoal">Intersects:</span>
                      {connectedSkills.slice(0, 6).map((cs) => (
                        <button
                          key={cs.id}
                          type="button"
                          onClick={() => handleNodeClick(cs.id)}
                          className="hover:text-electric underline decoration-dotted cursor-pointer"
                        >
                          {cs.label}
                        </button>
                      ))}
                      {connectedSkills.length > 6 && (
                        <span>+{connectedSkills.length - 6} more</span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between w-full text-xs font-mono text-slate-muted py-1">
                <div className="flex items-center gap-2">
                  <span className="text-electric font-bold">&rarr;</span>
                  <span>Click or hover any node in the constellation above to inspect technical context and project applications.</span>
                </div>
                <span className="text-[11px] text-slate-muted/70 hidden lg:inline">
                  ESC to clear selection
                </span>
              </div>
            )}
          </div>
        </div>

        {/* =========================================================================
            MOBILE VIEW: DELIBERATE CLUSTER EXPLORER (Touch-Friendly & Non-Clipped)
           ========================================================================= */}
        <div className="block md:hidden pt-4 space-y-4">
          <div className="p-3 bg-yellow/15 border-l-2 border-yellow text-xs font-mono text-charcoal flex items-center justify-between">
            <span>Tap any skill badge below to view factual context and intersections.</span>
            {activeNodeId && (
              <button
                type="button"
                onClick={handleReset}
                className="text-xs font-bold underline text-electric ml-2 shrink-0"
              >
                Reset
              </button>
            )}
          </div>

          {/* Active Skill Inspector Card on Mobile */}
          {activeNode && (
            <div className="p-4 bg-white border-2 border-electric shadow-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 bg-electric text-white">
                  {activeNode.tier === "cluster" ? "Cluster Hub" : "Selected Skill"}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveNodeId(null)}
                  className="text-slate-muted hover:text-charcoal text-xs font-mono font-bold"
                  aria-label="Close details"
                >
                  &times; Close
                </button>
              </div>

              <h4 className="font-sans font-bold text-base text-charcoal">
                {activeNode.label}
              </h4>
              <p className="text-xs font-mono text-slate-muted">
                {SKILL_CLUSTERS.find((c) => c.id === activeNode.clusterId)?.label}
              </p>

              <p className="text-xs text-charcoal/90 leading-relaxed font-sans pt-1 border-t border-charcoal/10">
                {activeNode.description}
              </p>

              {activeNode.projects && activeNode.projects.length > 0 && (
                <div className="text-[11px] font-mono pt-1 text-charcoal">
                  <span className="font-bold text-slate-muted">Applied in: </span>
                  <span className="text-electric font-semibold">
                    {activeNode.projects.join(", ")}
                  </span>
                </div>
              )}

              {connectedSkills.length > 0 && (
                <div className="pt-2 border-t border-charcoal/10">
                  <span className="text-[10px] font-mono uppercase font-bold text-slate-muted block mb-1">
                    Connected Technologies:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {connectedSkills.map((cs) => (
                      <button
                        key={cs.id}
                        type="button"
                        onClick={() => handleNodeClick(cs.id)}
                        className="text-[10px] font-mono px-1.5 py-0.5 bg-charcoal/[0.04] border border-charcoal/15 text-charcoal active:bg-electric active:text-white"
                      >
                        {cs.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Render Cluster Cards */}
          {SKILL_CLUSTERS.filter(
            (c) => selectedClusterFilter === "all" || selectedClusterFilter === c.id
          ).map((cluster, cIdx) => {
            const clusterSkills = SKILL_NODES.filter(
              (n) => n.clusterId === cluster.id && n.tier !== "cluster"
            );

            return (
              <div
                key={cluster.id}
                className="border border-charcoal/20 bg-white p-4 shadow-xs"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-muted">
                      0{cIdx + 1} {"//"}
                    </span>
                    <h3 className="font-sans font-bold text-base text-charcoal">
                      {cluster.label}
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono text-slate-muted bg-charcoal/[0.04] px-1.5 py-0.5 border border-charcoal/10">
                    {clusterSkills.length} Skills
                  </span>
                </div>

                <p className="type-caption text-slate-muted text-xs mb-3 font-mono">
                  {cluster.tagline}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {clusterSkills.map((skill) => {
                    const isSelected = activeNodeId === skill.id;
                    const isConnected = connectedNodeIds.has(skill.id);

                    return (
                      <button
                        key={skill.id}
                        type="button"
                        onClick={() => handleNodeClick(skill.id)}
                        className={`text-[11px] font-mono px-2 py-1 border transition-all ${
                          isSelected
                            ? "bg-electric text-white border-electric font-bold shadow-xs"
                            : isConnected && activeNodeId
                            ? "bg-yellow/30 text-charcoal border-yellow font-semibold"
                            : skill.tier === "primary"
                            ? "bg-white text-charcoal border-charcoal/30 font-medium hover:border-charcoal"
                            : "bg-charcoal/[0.03] text-charcoal/80 border-charcoal/15 hover:border-charcoal"
                        }`}
                      >
                        {skill.label}
                        {skill.tier === "primary" && (
                          <span className="ml-1 text-[9px] text-electric">&bull;</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Minimal Footer Note */}
        <div className="pt-6 flex flex-wrap items-center justify-between text-xs sm:text-[13px] font-mono text-slate-muted gap-4">
          <div className="flex items-center gap-3">
            <span>5 PRIMARY CLUSTERS &bull; 48 PRODUCTION SKILLS</span>
            <span className="hidden sm:inline">&bull;</span>
            <span className="hidden sm:inline">ZERO ARBITRARY PERCENTAGE RATINGS</span>
          </div>
          <span>CROSS-DOMAIN INTERSECTION TOPOLOGY</span>
        </div>
      </div>
    </section>
  );
}
