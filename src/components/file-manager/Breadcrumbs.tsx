"use client";

import { getBreadcrumbs } from "@/data/filesystem";

interface BreadcrumbsProps {
  currentPath: string;
  canGoBack: boolean;
  searchQuery: string;
  onBack: () => void;
  onNavigate: (path: string) => void;
  onSearchChange: (q: string) => void;
  onNewTab: () => void;
}

export default function Breadcrumbs({
  currentPath,
  canGoBack,
  searchQuery,
  onBack,
  onNavigate,
  onSearchChange,
  onNewTab,
}: BreadcrumbsProps) {
  const crumbs = getBreadcrumbs(currentPath);

  return (
    <header className="px-4 py-2.5 bg-os-cream border-b border-slate-900/8 flex flex-wrap items-center justify-between gap-2 shrink-0">
      {/* Left: Back + Simple Breadcrumb */}
      <div className="flex items-center gap-2 min-w-0 flex-1">
        <button
          type="button"
          onClick={onBack}
          disabled={!canGoBack}
          aria-label="Back"
          title="Back"
          className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-900/6 disabled:opacity-30 disabled:pointer-events-none cursor-pointer text-xs shrink-0"
        >
          &larr;
        </button>

        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1 text-xs min-w-0 overflow-x-auto os-scroll"
        >
          {crumbs.map((c, idx) => (
            <div key={c.path} className="flex items-center gap-1 shrink-0">
              {idx > 0 && <span className="text-slate-400">/</span>}
              <button
                type="button"
                onClick={() => onNavigate(c.path)}
                className={`px-1.5 py-0.5 rounded-md hover:bg-os-blue/70 cursor-pointer transition-colors ${
                  idx === crumbs.length - 1
                    ? "font-semibold text-slate-900"
                    : "text-slate-500"
                }`}
              >
                {c.label}
              </button>
            </div>
          ))}
        </nav>
      </div>

      {/* Right: Compact Search + Subtle New Tab */}
      <div className="flex items-center gap-1.5 shrink-0">
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search folder..."
          aria-label="Search current folder"
          className="w-32 sm:w-44 px-2.5 py-1 rounded-lg bg-white border border-slate-900/10 text-xs text-slate-800 placeholder:text-slate-400"
        />
        <button
          type="button"
          onClick={onNewTab}
          aria-label="New tab"
          title="Open new tab"
          className="w-7 h-7 rounded-lg bg-white hover:bg-os-yellow border border-slate-900/10 flex items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer font-mono text-sm"
        >
          +
        </button>
      </div>
    </header>
  );
}
