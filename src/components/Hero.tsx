"use client";

import Link from "next/link";
import CurrentlyBuilding from "./CurrentlyBuilding";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function Hero() {
  const { identity } = PORTFOLIO_DATA;

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="pt-10 sm:pt-10 pb-8 sm:pb-12 border-b border-charcoal/15 bg-white overflow-hidden"
    >
      <div className="layout-container">
        {/* =========================================================================
            UPPER TIER: NAME LOCKUP & CONCISE STATEMENT (Connected Composition)
           ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center pb-6 sm:pb-8">
          {/* Left Column: Expressive Mixed-Typography Name with Handwritten Accents */}
          <div className="lg:col-span-6 relative">
            {/* Monumental Name */}
            <h1 className="font-sans font-extrabold text-charcoal tracking-tight text-4xl sm:text-5xl lg:text-6xl leading-[0.98]">
              <span className="relative inline-block">
                Durgesh
                {/* Sparkle Doodle Rays right at the upper-right corner */}
                <span
                  className="absolute -top-2.5 -right-3 sm:-right-4 text-charcoal/80 pointer-events-none select-none"
                  aria-hidden="true"
                >
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                  >
                    <path d="M12 2v4M4.93 4.93l2.83 2.83M2 12h4" />
                  </svg>
                </span>

                {/* Handwritten "that's me!" tightly connected above the name with curved arrow */}
                <span
                  className="absolute -top-7 sm:-top-8 right-0 sm:right-2 flex flex-col items-end pointer-events-none select-none whitespace-nowrap"
                  aria-hidden="true"
                >
                  <span className="font-editorial-italic text-xs sm:text-sm text-charcoal/90 -rotate-6 tracking-wide">
                    that&apos;s me!
                  </span>
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-charcoal/70 -rotate-6 mr-2 -mt-0.5 shrink-0"
                    viewBox="0 0 28 28"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 4 C 17 12, 10 16, 3 18" />
                    <path d="M3 18 L 9 13" />
                    <path d="M3 18 L 6 22" />
                  </svg>
                </span>
              </span>
              <br />
              <span className="relative inline-block font-editorial-italic font-normal text-electric my-1">
                Pranendra
                {/* Organic Hand-drawn Blue Scribble Underline */}
                <svg
                  className="absolute -bottom-2.5 left-0 w-full h-3 text-electric pointer-events-none"
                  viewBox="0 0 160 12"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 7 C 32 1, 72 11, 112 4 C 132 1, 148 9, 158 5"
                    stroke="currentColor"
                    strokeWidth={3}
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <br />
              Mishra.
            </h1>
          </div>

          {/* Right Column: Grounded Human Statement & Status Pill */}
          <div className="lg:col-span-6 lg:border-l lg:border-charcoal/20 lg:pl-8 flex flex-col justify-center">
            {/* Minimal Monospace Metadata */}
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-muted mb-3 flex items-center gap-2">
              <span className="font-bold text-charcoal">{identity.education}</span>
            </div>

            {/* Core Human Statement with Yellow Highlighter Accent */}
            <p className="font-sans font-semibold text-charcoal text-lg sm:text-2xl leading-snug mb-5 break-words">
              I build with data, make things with code, and follow ideas that{" "}
              <span className="bg-yellow/90 px-1.5 py-0.5 text-charcoal rounded-xs inline-block">
                catch my attention.
              </span>
            </p>

            {/* Location & Interactive Status Pill Row */}
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
              <span className="text-slate-muted flex items-center gap-1">
                <svg
                  className="w-3.5 h-3.5 text-slate-muted"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span>{identity.location}</span>
              </span>

              <span className="text-slate-muted/40 font-mono hidden sm:inline">|</span>

              <CurrentlyBuilding />
            </div>
          </div>
        </div>

        {/* =========================================================================
            LOWER TIER (Same First Viewport): IMMEDIATE FEATURED PROJECT PREVIEW
           ========================================================================= */}
        <div className="pt-8 border-t border-charcoal/15">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-charcoal/[0.02] border border-charcoal/15 p-4 sm:p-7 relative group">
            {/* Top Blue Tape Highlight on the Preview Box */}
            <div className="absolute -top-2.5 left-8 w-14 h-4 bg-electric/85 border border-charcoal/30 -rotate-2 pointer-events-none select-none" />

            {/* Left: Metadata & Project Statement */}
            <div className="max-w-md">
              <div className="flex items-center gap-2 text-xs font-mono mb-2">
                <span className="font-bold text-electric uppercase tracking-wider">
                  SELECTED WORK &rarr;
                </span>
                <span className="text-slate-muted text-[11px] font-medium">01 // WINDOWS</span>
              </div>

              <h2 className="font-sans font-black text-2xl sm:text-3xl text-charcoal mb-2">
                <a
                  href="#projects"
                  className="hover:text-electric transition-colors flex items-center gap-2"
                >
                  <span>Kya-Ray</span>
                  <span className="text-base text-electric font-mono">&rarr;</span>
                </a>
              </h2>

              <p className="type-caption text-charcoal/80 text-sm leading-relaxed mb-4">
                A context-aware AI desktop assistant for Windows. Select text, invoke a shortcut,
                and receive instant contextual help without switching applications.
              </p>

              <Link
                href="#projects"
                className="editorial-link font-mono text-xs uppercase tracking-wider text-electric font-bold"
              >
                <span className="editorial-link-underline">view full architecture &amp; code</span>
                <span>&rarr;</span>
              </Link>
            </div>

            {/* Right: Miniature Desktop Window Widget with Sticky Note */}
            <div className="relative w-full md:w-80 lg:w-96 shrink-0">
              {/* Playful Yellow Sticky Note on Corner */}
              <div className="absolute -top-3 right-2 sm:-right-4 z-10 bg-yellow px-2 py-1 border border-charcoal/40 shadow-xs rotate-3 pointer-events-none select-none">
                <span className="font-editorial-italic text-[11px] text-charcoal font-semibold">
                  a tool I use everyday.
                </span>
              </div>

              {/* Miniature Windows Desktop Frame */}
              <div className="border border-charcoal/30 bg-white shadow-sm overflow-hidden">
                {/* Titlebar */}
                <div className="bg-charcoal px-3 py-1.5 flex items-center justify-between text-white text-[10px] font-mono">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-400" />
                    <span className="w-2 h-2 rounded-full bg-yellow" />
                    <span className="w-2 h-2 rounded-full bg-green-400" />
                    <span className="ml-1 text-[10px] text-white/80">Kya-Ray Assistant</span>
                  </div>
                  <span className="text-[9px] text-white/60">Ctrl + Space</span>
                </div>

                {/* Simulated Desktop Context Extraction */}
                <div className="p-3 text-xs font-mono space-y-2 bg-[#FAF9F6]">
                  <div className="p-2 bg-yellow/20 border-l-2 border-yellow text-[11px] text-charcoal/90 leading-tight">
                    <span className="text-[9px] text-slate-muted block uppercase">Selected Text:</span>
                    &ldquo;structural breaks vs stochastic drift...&rdquo;
                  </div>

                  {/* Floating AI Pill */}
                  <div className="p-2 bg-white border border-charcoal/20 shadow-xs flex items-center justify-between">
                    <span className="text-[11px] text-electric font-bold">
                      Instant Synthesis &bull; Groq API
                    </span>
                    <span className="text-[9px] bg-electric text-white px-1 py-0.5">Ready</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
