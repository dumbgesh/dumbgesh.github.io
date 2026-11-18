"use client";

import { useState } from "react";

interface Node {
  id: string;
  label: string;
  x: number;
  y: number;
  isHub?: boolean;
  category: "all" | "ml" | "prog" | "ai" | "res" | "core";
  project: string;
  desc: string;
}

interface Edge {
  source: string;
  target: string;
  category?: string;
}

const NODES: Node[] = [
  // Hubs
  {
    id: "hub-center",
    label: "Applied AI Core",
    x: 440,
    y: 180,
    isHub: true,
    category: "core",
    project: "Kya-Ray, Asthma Study & QuantFusion",
    desc: "The nexus of software engineering, empirical statistics, and LLM automation.",
  },
  {
    id: "hub-ml",
    label: "ML & Data Science",
    x: 230,
    y: 105,
    isHub: true,
    category: "ml",
    project: "Asthma Exacerbation Study & Credit Engine",
    desc: "Supervised classification, statistical data pipelines, and clinical evaluation.",
  },
  {
    id: "hub-prog",
    label: "Programming & Systems",
    x: 230,
    y: 255,
    isHub: true,
    category: "prog",
    project: "Kya-Ray & FastAPI Services",
    desc: "Core backend architecture, REST APIs, and native desktop systems.",
  },
  {
    id: "hub-ai",
    label: "AI & Automation",
    x: 650,
    y: 105,
    isHub: true,
    category: "ai",
    project: "Kya-Ray Assistant & AI NBFC Chatbot",
    desc: "Groq API integration, desktop context injection, and prompt pipelines.",
  },
  {
    id: "hub-res",
    label: "Research & Analytics",
    x: 650,
    y: 255,
    isHub: true,
    category: "res",
    project: "QuantFusion Symposium & Agency Internship",
    desc: "Empirical evaluation, class imbalance diagnosis, and financial risk studies.",
  },

  // ML Nodes
  {
    id: "scikit-learn",
    label: "Scikit-learn",
    x: 100,
    y: 60,
    category: "ml",
    project: "Asthma Prediction",
    desc: "Naive Bayes classification, patient-grouped splits, and confusion metrics.",
  },
  {
    id: "pandas-numpy",
    label: "Pandas & NumPy",
    x: 85,
    y: 135,
    category: "ml",
    project: "ERR India & Asthma Study",
    desc: "Tabular wrangling, environmental telemetry pipelines, and vector operations.",
  },
  {
    id: "feat-eng",
    label: "Feature Engineering",
    x: 230,
    y: 35,
    category: "ml",
    project: "Asthma Prediction",
    desc: "Categorical feature encoding across 22 pediatric clinical variables.",
  },
  {
    id: "imbalance",
    label: "Imbalance Handling",
    x: 345,
    y: 60,
    category: "ml",
    project: "Asthma Study & QuantFusion",
    desc: "Analyzing minority class degradation vs. dominant 81.6% baseline.",
  },

  // Programming Nodes
  {
    id: "python",
    label: "Python",
    x: 95,
    y: 215,
    category: "prog",
    project: "All Systems",
    desc: "Primary language for data science, desktop tooling, and REST APIs.",
  },
  {
    id: "fastapi",
    label: "FastAPI",
    x: 85,
    y: 295,
    category: "prog",
    project: "FastAPI Leave API & Credit Engine",
    desc: "High-throughput asynchronous REST endpoints and Pydantic validation.",
  },
  {
    id: "sql",
    label: "SQL & Schemas",
    x: 230,
    y: 330,
    category: "prog",
    project: "FastAPI Leave Management",
    desc: "Relational modeling, query optimization, and persistent record storage.",
  },
  {
    id: "git",
    label: "Git & GitHub",
    x: 345,
    y: 295,
    category: "prog",
    project: "github.com/dumbgesh",
    desc: "Version control, branching models, and open reproducibility.",
  },

  // AI & Automation Nodes
  {
    id: "groq-api",
    label: "Groq API",
    x: 535,
    y: 60,
    category: "ai",
    project: "Kya-Ray Assistant",
    desc: "Ultra-low latency inference for instant selected desktop text synthesis.",
  },
  {
    id: "pyside6",
    label: "PySide6 / Qt",
    x: 650,
    y: 35,
    category: "ai",
    project: "Kya-Ray Assistant",
    desc: "Native Windows desktop GUI, global hotkey listeners, and overlay frames.",
  },
  {
    id: "llm-integ",
    label: "LLM Workflows",
    x: 775,
    y: 60,
    category: "ai",
    project: "Kya-Ray & AI Chatbot",
    desc: "Context-aware prompt structuring, streaming output, and error fallbacks.",
  },
  {
    id: "multithread",
    label: "Multithreading",
    x: 795,
    y: 135,
    category: "ai",
    project: "Kya-Ray Assistant",
    desc: "Non-blocking API threading ensuring Windows GUI responsiveness.",
  },

  // Research & Analytics Nodes
  {
    id: "eval-baselines",
    label: "Baseline Benchmarking",
    x: 535,
    y: 295,
    category: "res",
    project: "Asthma Prediction",
    desc: "Rigorous comparison against majority-class baseline to prevent false optimism.",
  },
  {
    id: "risk-modeling",
    label: "Risk Modeling",
    x: 650,
    y: 330,
    category: "res",
    project: "QuantFusion & Credit Scoring",
    desc: "Investigating financial prediction degradation under noisy or missing data.",
  },
  {
    id: "market-analysis",
    label: "Market Analysis",
    x: 775,
    y: 295,
    category: "res",
    project: "Production Agency",
    desc: "Consumer behaviour synthesis, competitor metrics, and strategic briefs.",
  },
  {
    id: "eda-viz",
    label: "Empirical EDA",
    x: 795,
    y: 215,
    category: "res",
    project: "ERR India & QuantFusion",
    desc: "Telemetry trend exploration, particulate distributions, and outlier checks.",
  },
];

const EDGES: Edge[] = [
  // Center connections
  { source: "hub-center", target: "hub-ml" },
  { source: "hub-center", target: "hub-prog" },
  { source: "hub-center", target: "hub-ai" },
  { source: "hub-center", target: "hub-res" },

  // ML Hub connections
  { source: "hub-ml", target: "scikit-learn" },
  { source: "hub-ml", target: "pandas-numpy" },
  { source: "hub-ml", target: "feat-eng" },
  { source: "hub-ml", target: "imbalance" },

  // Programming Hub connections
  { source: "hub-prog", target: "python" },
  { source: "hub-prog", target: "fastapi" },
  { source: "hub-prog", target: "sql" },
  { source: "hub-prog", target: "git" },

  // AI Hub connections
  { source: "hub-ai", target: "groq-api" },
  { source: "hub-ai", target: "pyside6" },
  { source: "hub-ai", target: "llm-integ" },
  { source: "hub-ai", target: "multithread" },

  // Research Hub connections
  { source: "hub-res", target: "eval-baselines" },
  { source: "hub-res", target: "risk-modeling" },
  { source: "hub-res", target: "market-analysis" },
  { source: "hub-res", target: "eda-viz" },

  // Cross-domain edges (genuine connections)
  { source: "python", target: "fastapi" },
  { source: "python", target: "scikit-learn" },
  { source: "python", target: "pyside6" },
  { source: "groq-api", target: "hub-center" },
  { source: "pyside6", target: "multithread" },
  { source: "imbalance", target: "eval-baselines" },
  { source: "risk-modeling", target: "pandas-numpy" },
];

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeNodeId, setActiveNodeId] = useState<string>("hub-center");

  const activeNode = NODES.find((n) => n.id === activeNodeId) || NODES[0];

  // Helper to determine if an edge is connected to active node
  const isEdgeActive = (edge: Edge) => {
    return edge.source === activeNodeId || edge.target === activeNodeId;
  };

  // Helper to check if a node is connected to active node
  const isConnectedToActive = (nodeId: string) => {
    if (nodeId === activeNodeId) return true;
    return EDGES.some(
      (e) =>
        (e.source === activeNodeId && e.target === nodeId) ||
        (e.target === activeNodeId && e.source === nodeId)
    );
  };

  // Filter nodes for category tabs
  const isNodeVisible = (node: Node) => {
    if (selectedCategory === "all") return true;
    if (node.id === "hub-center") return true;
    return node.category === selectedCategory;
  };

  return (
    <section
      id="skills"
      aria-label="Skills & Capabilities Knowledge Graph"
      className="py-10 sm:py-14 lg:py-16 border-b border-charcoal/15 bg-white"
    >
      <div className="layout-container">
        {/* Compact Section Header */}
        <div className="pb-6 sm:pb-8 border-b border-charcoal/15 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-electric font-mono text-xs sm:text-[13px] font-bold uppercase tracking-widest">
                {"// 04 \u2022 KNOWLEDGE GRAPH & WORKING STACK"}
              </span>
              <span className="sticker-tag text-[10px] sm:text-xs px-2 py-0.5">
                Experimental View
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-[3.75rem] font-sans font-black tracking-tight text-charcoal leading-[1.05]">
              Skills &amp;{" "}
              <span className="font-editorial-italic font-normal text-electric">
                Systems Graph
              </span>
            </h2>
          </div>
          <p className="type-caption text-slate-muted max-w-md text-xs sm:text-sm lg:text-[15px] font-mono leading-relaxed">
            An interconnected network mapping data science, applied software development, and empirical evaluation.
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="pt-6 pb-4 flex flex-wrap items-center gap-2">
          <span className="text-xs sm:text-[13px] font-mono uppercase font-bold text-slate-muted mr-1">
            Cluster Filter:
          </span>
          {[
            { id: "all", label: "Full Network" },
            { id: "ml", label: "ML & Data Science" },
            { id: "prog", label: "Programming & Systems" },
            { id: "ai", label: "AI & Automation" },
            { id: "res", label: "Research & Analytics" },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1 text-xs sm:text-[13px] font-mono transition-all border ${
                selectedCategory === cat.id
                  ? "bg-charcoal text-white border-charcoal font-bold"
                  : "bg-white text-charcoal/80 border-charcoal/20 hover:border-charcoal hover:bg-charcoal/[0.03]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* =========================================================================
            DESKTOP VIEW: INTERACTIVE SVG KNOWLEDGE GRAPH
           ========================================================================= */}
        <div className="hidden md:block relative border border-charcoal/20 bg-[#FAF9F6] p-4 sm:p-6 overflow-hidden">
          {/* Subtle Grid Watermark in Background */}
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(#171717 1px, transparent 1px), linear-gradient(90deg, #171717 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          <svg
            viewBox="0 0 880 370"
            className="w-full h-[370px] select-none"
            aria-label="Interactive Skills Graph"
          >
            {/* Edges */}
            <g className="edges">
              {EDGES.map((edge, idx) => {
                const sourceNode = NODES.find((n) => n.id === edge.source);
                const targetNode = NODES.find((n) => n.id === edge.target);
                if (!sourceNode || !targetNode) return null;

                const active = isEdgeActive(edge);
                const visible =
                  isNodeVisible(sourceNode) && isNodeVisible(targetNode);

                return (
                  <line
                    key={idx}
                    x1={sourceNode.x}
                    y1={sourceNode.y}
                    x2={targetNode.x}
                    y2={targetNode.y}
                    stroke={active ? "#315BFF" : "#171717"}
                    strokeWidth={active ? 2 : 1}
                    strokeDasharray={edge.source === "hub-center" ? "4 3" : undefined}
                    opacity={visible ? (active ? 0.95 : 0.16) : 0.04}
                    className="transition-all duration-300"
                  />
                );
              })}
            </g>

            {/* Nodes */}
            <g className="nodes">
              {NODES.map((node) => {
                const isSelected = node.id === activeNodeId;
                const isConnected = isConnectedToActive(node.id);
                const visible = isNodeVisible(node);

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={() => setActiveNodeId(node.id)}
                    onMouseEnter={() => setActiveNodeId(node.id)}
                    className="cursor-pointer focus:outline-hidden"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        setActiveNodeId(node.id);
                      }
                    }}
                    role="button"
                    aria-label={`Skill: ${node.label}, Category: ${node.category}`}
                    opacity={visible ? 1 : 0.15}
                  >
                    {/* Outer pulse circle for Hubs */}
                    {node.isHub && (
                      <circle
                        r={isSelected ? 26 : 22}
                        fill={isSelected ? "#315BFF" : "#171717"}
                        fillOpacity={isSelected ? 0.12 : 0.04}
                        className="transition-all duration-300"
                      />
                    )}

                    {/* Node Core Shape */}
                    <circle
                      r={node.isHub ? 12 : 6}
                      fill={
                        isSelected
                          ? "#315BFF"
                          : isConnected
                          ? "#FFD84D"
                          : node.isHub
                          ? "#171717"
                          : "#FFFFFF"
                      }
                      stroke={isSelected ? "#315BFF" : "#171717"}
                      strokeWidth={node.isHub ? 2 : 1.5}
                      className="transition-all duration-200"
                    />

                    {/* Text Label */}
                    <text
                      dy={node.isHub ? 24 : -12}
                      textAnchor="middle"
                      className={`font-mono transition-all duration-200 pointer-events-none select-none ${
                        node.isHub
                          ? "text-[11px] font-bold fill-charcoal"
                          : isSelected
                          ? "text-[11px] font-bold fill-electric"
                          : isConnected
                          ? "text-[10px] font-semibold fill-charcoal"
                          : "text-[10px] fill-charcoal/70"
                      }`}
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>

          {/* Active Node Inspector Ribbon */}
          <div className="mt-3 pt-3 border-t border-charcoal/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
            <div className="flex items-center gap-3">
              <span className="bg-electric text-white px-2 py-0.5 text-[10px] font-bold uppercase">
                {activeNode.isHub ? "Domain Hub" : "Active Node"}
              </span>
              <span className="font-bold text-charcoal text-sm font-sans">
                {activeNode.label}
              </span>
              <span className="text-slate-muted hidden sm:inline">&bull;</span>
              <span className="text-charcoal/90 text-xs hidden sm:inline">
                {activeNode.desc}
              </span>
            </div>

            <div className="flex items-center gap-2 text-slate-muted text-[11px]">
              <span className="font-bold text-charcoal">Applied In:</span>
              <span className="text-electric">{activeNode.project}</span>
            </div>
          </div>
        </div>

        {/* =========================================================================
            MOBILE RESPONSIVE VIEW: ELEGANT CLUSTER CARDS (Touch Friendly)
           ========================================================================= */}
        <div className="block md:hidden pt-4 space-y-4">
          <div className="p-3 bg-yellow/15 border-l-2 border-yellow text-xs font-mono text-charcoal">
            Tap any skill chip below to preview its applied project &amp; context.
          </div>

          {[
            {
              id: "ml",
              title: "Machine Learning & Data Science",
              desc: "Predictive classification, clinical datasets, and telemetry pipelines.",
              skills: [
                { name: "Scikit-learn", proj: "Asthma Prediction (Naive Bayes)" },
                { name: "Pandas & NumPy", proj: "ERR India & Asthma Datasets" },
                { name: "Feature Engineering", proj: "22 Pediatric Variables" },
                { name: "Imbalance Handling", proj: "81.6% Majority Baseline Analysis" },
              ],
            },
            {
              id: "prog",
              title: "Programming & Architecture",
              desc: "Modular backend APIs, desktop services, and schemas.",
              skills: [
                { name: "Python", proj: "Primary Language across all builds" },
                { name: "FastAPI", proj: "Leave Management & Credit Scoring API" },
                { name: "SQL & Schemas", proj: "Relational Modeling & Persistent State" },
                { name: "Git & GitHub", proj: "github.com/dumbgesh" },
              ],
            },
            {
              id: "ai",
              title: "AI & Desktop Automation",
              desc: "Real-time context capture, LLM reasoning, and GUI systems.",
              skills: [
                { name: "Groq API", proj: "Kya-Ray Instant LLM Synthesis" },
                { name: "PySide6 / Qt", proj: "Kya-Ray Native Windows Desktop GUI" },
                { name: "LLM Workflows", proj: "Prompt Structuring & Context Injection" },
                { name: "Multithreading", proj: "Non-blocking Windows Application Threads" },
              ],
            },
            {
              id: "res",
              title: "Research & Analytical Evaluation",
              desc: "Empirical benchmarking, risk models, and qualitative synthesis.",
              skills: [
                { name: "Baseline Benchmarking", proj: "Asthma Study (76.3% test vs 81.6% base)" },
                { name: "Risk Modeling", proj: "QuantFusion 3rd Place Symposium Paper" },
                { name: "Market Analysis", proj: "Production Agency Internship" },
                { name: "Empirical EDA", proj: "Telemetry Distributions & Outlier Checks" },
              ],
            },
          ].map((cluster) => (
            <div
              key={cluster.id}
              className="border border-charcoal/20 bg-white p-4 shadow-xs"
            >
              <h3 className="font-sans font-bold text-base text-charcoal mb-1">
                {cluster.title}
              </h3>
              <p className="type-caption text-slate-muted text-xs mb-3">
                {cluster.desc}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {cluster.skills.map((s) => {
                  const isMobileActive = activeNode.label === s.name;
                  return (
                    <button
                      key={s.name}
                      onClick={() => {
                        const matched = NODES.find((n) => n.label === s.name);
                        if (matched) setActiveNodeId(matched.id);
                      }}
                      className={`text-[11px] font-mono px-2 py-1 border transition-colors ${
                        isMobileActive
                          ? "bg-electric text-white border-electric font-bold"
                          : "bg-charcoal/[0.04] border-charcoal/15 text-charcoal hover:border-charcoal"
                      }`}
                    >
                      {s.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Mobile Active Node Detail Callout */}
          <div className="p-3.5 bg-charcoal/[0.03] border border-charcoal/20 text-xs font-mono space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-electric uppercase text-[10px]">
                Selected Skill Details:
              </span>
              <span className="text-[10px] text-slate-muted">
                {activeNode.category.toUpperCase()}
              </span>
            </div>
            <div className="font-sans font-bold text-sm text-charcoal">
              {activeNode.label}
            </div>
            <div className="text-slate-muted text-[11px]">
              {activeNode.desc}
            </div>
            <div className="text-[11px] text-charcoal pt-1 border-t border-charcoal/10">
              <span className="font-bold text-slate-muted">Applied In: </span>
              <span className="text-electric">{activeNode.project}</span>
            </div>
          </div>
        </div>

        {/* Minimal Footer Note */}
        <div className="pt-6 flex flex-wrap items-center justify-between text-xs font-mono text-slate-muted gap-4">
          <span>APPLIED DATA SCIENCE &bull; FULL-STACK TOOLS &bull; PYTHON</span>
          <span>NO ARBITRARY PERCENTAGE BARS</span>
        </div>
      </div>
    </section>
  );
}
