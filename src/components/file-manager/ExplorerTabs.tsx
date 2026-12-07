"use client";

import { getNodeByPath } from "@/data/filesystem";
import type { ExplorerTabState } from "@/types/window";

interface ExplorerTabsProps {
  tabs: ExplorerTabState[];
  activeTabId: string;
  onSelectTab: (tabId: string) => void;
  onCloseTab: (tabId: string) => void;
  onNewTab: () => void;
}

export default function ExplorerTabs({
  tabs,
  activeTabId,
  onSelectTab,
  onCloseTab,
  onNewTab,
}: ExplorerTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Explorer Tabs"
      className="flex items-center gap-1 px-2.5 pt-1.5 bg-os-yellow/60 border-b border-slate-900/10 overflow-x-auto os-scroll shrink-0"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTabId;
        const node = getNodeByPath(tab.path);
        const label =
          node?.name === "Durgesh.OS" ? "Home" : (node?.name ?? "Folder");

        return (
          <div
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            className={`group flex items-center gap-1.5 px-2.5 py-1.5 rounded-t-lg border border-b-0 text-xs transition-colors shrink-0 max-w-[160px] ${
              isActive
                ? "bg-os-cream border-slate-900/12 text-slate-900 font-semibold"
                : "bg-white/45 border-transparent text-slate-600 hover:bg-white/75"
            }`}
          >
            <button
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className="truncate cursor-pointer text-left"
            >
              {label}
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onCloseTab(tab.id);
              }}
              aria-label={`Close ${label} tab`}
              className="w-4 h-4 rounded flex items-center justify-center text-slate-400 hover:text-slate-900 hover:bg-black/10 cursor-pointer text-xs leading-none"
            >
              &times;
            </button>
          </div>
        );
      })}

      <button
        type="button"
        onClick={onNewTab}
        aria-label="New tab"
        title="Open new tab"
        className="w-6 h-6 mb-1 rounded-md flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-black/8 cursor-pointer font-mono text-sm shrink-0"
      >
        +
      </button>
    </div>
  );
}
