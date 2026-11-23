"use client";

import Image from "next/image";
import CurrentlyBuilding from "./CurrentlyBuilding";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function Hero() {
  const { identity, flagshipProject } = PORTFOLIO_DATA;

  return (
    <section
      id="home"
      aria-label="Introduction and Flagship Project"
      className="pt-10 sm:pt-14 lg:pt-16 pb-12 sm:pb-16 border-b border-charcoal/15 bg-white overflow-hidden"
    >
      <div className="layout-container">
        {/* =========================================================================
            FIRST VIEWPORT: UNIFIED ASYMMETRICAL EDITORIAL COMPOSITION
           ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column (Cols 1-7): Monumental Name + Engineering Positioning */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            {/* Top Monospace Metadata Row */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-muted mb-6">
              <span className="font-bold text-charcoal tracking-wide uppercase">
                {identity.education}
              </span>
              <span>&bull;</span>
              <span>{identity.location}</span>
            </div>

            {/* Monumental Mixed-Typography Name Lockup */}
            <div className="relative pt-6 mb-8 select-none">
              {/* Handwritten "that's me!" safely positioned above Durgesh with no overlap */}
              <div
                className="absolute top-0 left-28 sm:left-36 flex items-center gap-1 pointer-events-none"
                aria-hidden="true"
              >
                <span className="font-editorial-italic text-xs sm:text-sm text-charcoal/80 -rotate-3 tracking-wide">
                  that&apos;s me!
                </span>
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 text-charcoal/70 -rotate-12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 4 C 13 10, 8 14, 4 17" />
                  <path d="M4 17 L 9 14" />
                  <path d="M4 17 L 7 21" />
                </svg>
              </div>

              {/* Name: Pranendra is in pure ink (no blue highlight, no blue underline) */}
              <h1 className="font-sans font-extrabold text-charcoal tracking-tight text-4xl sm:text-6xl lg:text-[4.75rem] leading-[0.96]">
                <span className="relative inline-block">
                  Durgesh
                  {/* Subtle Sparkle Rays Accent */}
                  <span
                    className="absolute -top-2.5 -right-3 sm:-right-4 text-charcoal/80 pointer-events-none"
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
                </span>
                <br />
                <span className="relative inline-block font-editorial-italic font-normal text-charcoal my-0.5">
                  Pranendra
                </span>
                <br />
                <span>
                  Mishra<span className="text-electric">.</span>
                </span>
              </h1>
            </div>

            {/* Core Human Statement with Restrained Highlighter Marker */}
            <div className="space-y-4 max-w-xl">
              <h2 className="font-sans font-bold text-lg sm:text-2xl text-charcoal leading-snug">
                Building systems, exploring intelligence,{" "}
                <span className="bg-yellow/90 px-1.5 py-0.5 text-charcoal rounded-xs inline-block">
                  and figuring things out along the way.
                </span>
              </h2>

              <p className="type-body text-charcoal/85 text-xs sm:text-sm lg:text-[15px] leading-relaxed">
                {identity.heroBio}
              </p>

              {/* Live Desk Status Pill */}
              <div className="pt-2">
                <CurrentlyBuilding />
              </div>
            </div>
          </div>

          {/* Right Column (Cols 8-12): Flagship Focal Project (Kya-Ray) */}
          <div className="lg:col-span-5 flex flex-col justify-between lg:pt-8">
            <div className="border border-charcoal/20 bg-charcoal/[0.015] p-5 sm:p-6 shadow-xs relative group hover:border-charcoal/40 transition-colors">
              {/* Header Label */}
              <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-charcoal/10 font-mono text-[11px] sm:text-xs">
                <span className="text-electric font-bold uppercase tracking-wider">
                  FLAGSHIP BUILD ↳ 01
                </span>
                <span className="text-slate-muted text-[10px] sm:text-[11px] shrink-0 font-medium">
                  {flagshipProject.category}
                </span>
              </div>

              {/* Title & Tagline */}
              <div className="mb-4">
                <div className="flex items-baseline justify-between gap-2 mb-1">
                  <h3 className="font-sans font-black text-2xl sm:text-3xl text-charcoal group-hover:text-electric transition-colors">
                    {flagshipProject.title}
                  </h3>
                  <span className="text-[10px] font-mono text-electric border border-electric/30 px-1.5 py-0.5 bg-electric/[0.04] font-semibold shrink-0">
                    {flagshipProject.status}
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] text-charcoal/80 font-mono leading-relaxed mb-3">
                  {flagshipProject.description}
                </p>
              </div>

              {/* Real Application Screenshot */}
              <div className="border border-charcoal/20 bg-white shadow-xs overflow-hidden mb-4">
                <Image
                  src={flagshipProject.image}
                  alt={flagshipProject.imageAlt}
                  width={627}
                  height={275}
                  className="w-full h-auto object-contain block"
                  priority
                />
              </div>

              {/* Key Technical Mechanics */}
              <div className="border-l-2 border-charcoal/20 pl-3 mb-4 space-y-1 bg-white/60 py-2 pr-2 text-xs font-mono text-charcoal/85">
                <span className="text-[10px] uppercase font-bold text-slate-muted tracking-wider block">
                  Core Architecture
                </span>
                <p className="text-[11px] text-slate-muted leading-relaxed">
                  Qt signals/slots thread-safety &bull; Global hotkeys &bull; Streaming Groq API &bull; PyInstaller
                </p>
              </div>

              {/* Footer Links & Tags */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-charcoal/10 text-xs font-mono">
                <div className="flex flex-wrap gap-1">
                  {flagshipProject.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="tag-pill text-[10px]">
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={flagshipProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link font-mono text-xs uppercase tracking-wider text-electric font-bold inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                >
                  <span>inspect on github</span>
                  <span>↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
