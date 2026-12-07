"use client";

import { useState, useEffect } from "react";
import { ChalkIcon } from "@/components/icons/ChalkIcons";
import {
  CHALK_COLORS,
  type ChalkColorId,
  type ChalkStrokeSize,
} from "@/types/chalkboard";
import type { ShelfAppConfig } from "@/types/desktop";
import type { OsWindow } from "@/types/window";

export const SHELF_APPS: ShelfAppConfig[] = [
  {
    id: "about-me",
    label: "About Me",
    icon: "about-me",
    targetApp: "about-me",
  },
  {
    id: "projects",
    label: "Projects",
    icon: "projects",
    targetApp: "projects",
  },
  {
    id: "game-center",
    label: "Game Center",
    icon: "game-center",
    targetApp: "game-center",
  },
  {
    id: "connect",
    label: "Connect",
    icon: "connect",
    targetApp: "connect",
  },
  {
    id: "terminal",
    label: "Terminal",
    icon: "terminal",
    targetApp: "terminal",
  },
];

interface DesktopShelfProps {
  windows: OsWindow[];
  activeWindowId: string | null;
  onActivateShortcut: (app: ShelfAppConfig) => void;
  onSelectWindow: (windowId: string) => void;
  // Chalkboard controls
  chalkColor: ChalkColorId;
  strokeSize: ChalkStrokeSize;
  isEraser: boolean;
  canUndo: boolean;
  onSelectChalkColor: (id: ChalkColorId) => void;
  onSelectStrokeSize: (size: ChalkStrokeSize) => void;
  onToggleEraser: () => void;
  onUndoBoard: () => void;
  onClearBoard: () => void;
}

function DusterIllustration() {
  return (
    <svg className="w-6 h-5 md:w-7 md:h-6" viewBox="0 0 28 22" fill="none" aria-hidden="true">
      <rect
        x="2"
        y="3"
        width="24"
        height="8"
        rx="2"
        fill="#D97706"
        stroke="#451A03"
        strokeWidth="1.4"
      />
      <rect
        x="3"
        y="11"
        width="22"
        height="7"
        rx="1.5"
        fill="#F1F5F9"
        stroke="#475569"
        strokeWidth="1.2"
      />
      <line x1="7" y1="14.5" x2="21" y2="14.5" stroke="#CBD5E1" strokeWidth="1" />
    </svg>
  );
}

export default function DesktopShelf({
  windows,
  activeWindowId,
  onActivateShortcut,
  chalkColor,
  strokeSize,
  isEraser,
  canUndo,
  onSelectChalkColor,
  onSelectStrokeSize,
  onToggleEraser,
  onUndoBoard,
  onClearBoard,
}: DesktopShelfProps) {
  const [clockText, setClockText] = useState("");
  const [muted, setMuted] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    const formatClock = () => {
      const now = new Date();
      const dateStr = now.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
      const timeStr = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
      return `${dateStr} · ${timeStr}`;
    };

    const init = setTimeout(() => setClockText(formatClock()), 0);
    const timer = setInterval(() => setClockText(formatClock()), 15000);
    return () => {
      clearTimeout(init);
      clearInterval(timer);
    };
  }, []);

  const openWindows = windows.filter((w) => w.state !== "closed");

  const renderChalkControls = () => (
    <div className="flex items-center gap-1.5 md:gap-2">
      {/* Chalk Colour Selector */}
      <div
        className="flex items-center gap-1 md:gap-1.5 px-1.5 md:px-2.5 py-1 md:py-1.5 rounded-lg bg-black/20 border border-amber-100/15"
        role="group"
        aria-label="Chalk colors"
      >
        {CHALK_COLORS.map((c) => {
          const active = !isEraser && chalkColor === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelectChalkColor(c.id)}
              aria-label={`${c.label} chalk`}
              aria-pressed={active}
              title={`${c.label} chalk`}
              style={{ backgroundColor: c.hex }}
              className={`w-3.5 h-3.5 md:w-[18px] md:h-[18px] rounded-full cursor-pointer transition-transform ${
                active
                  ? "scale-125 ring-2 ring-white shadow-xs"
                  : "opacity-80 hover:opacity-100 hover:scale-110"
              }`}
            />
          );
        })}
      </div>

      {/* Stroke Size Control */}
      <div
        className="hidden sm:flex items-center gap-0.5 md:gap-1 px-1 md:px-1.5 py-0.5 md:py-1 rounded-lg bg-black/20 border border-amber-100/15"
        role="group"
        aria-label="Chalk stroke size"
      >
        {(["sm", "md", "lg"] as ChalkStrokeSize[]).map((sz) => (
          <button
            key={sz}
            type="button"
            onClick={() => onSelectStrokeSize(sz)}
            aria-label={`Stroke size ${sz}`}
            aria-pressed={strokeSize === sz}
            className={`px-1.5 md:px-2 py-0.5 rounded text-[10px] md:text-xs font-mono uppercase cursor-pointer transition-colors ${
              strokeSize === sz
                ? "bg-amber-200 text-slate-900 font-bold"
                : "text-amber-100/80 hover:bg-white/10"
            }`}
          >
            {sz === "sm" ? "S" : sz === "md" ? "M" : "L"}
          </button>
        ))}
      </div>

      {/* Classroom Duster (Eraser Mode) */}
      <button
        type="button"
        onClick={onToggleEraser}
        aria-label={isEraser ? "Exit eraser mode" : "Activate chalk duster"}
        aria-pressed={isEraser}
        title={isEraser ? "Duster active (click to exit)" : "Classroom Duster"}
        className={`relative flex items-center gap-1.5 px-1.5 md:px-2.5 py-1 md:py-1.5 rounded-lg border cursor-pointer transition-all ${
          isEraser
            ? "bg-amber-200/35 border-amber-200 ring-2 ring-amber-300 -translate-y-0.5"
            : "bg-black/15 border-amber-100/15 hover:bg-white/15"
        }`}
      >
        <DusterIllustration />
        {isEraser && (
          <span className="hidden lg:inline font-mono text-[10px] md:text-xs text-amber-100 font-semibold">
            Eraser
          </span>
        )}
      </button>

      {/* Undo */}
      <button
        type="button"
        onClick={onUndoBoard}
        disabled={!canUndo}
        aria-label="Undo chalk stroke"
        title="Undo"
        className="px-1.5 md:px-2.5 py-1 md:py-1.5 rounded-lg bg-black/15 hover:bg-white/15 border border-amber-100/15 font-mono text-[10px] md:text-xs text-amber-100 disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
      >
        Undo
      </button>

      {/* Clear Board with Confirmation */}
      {confirmClear ? (
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              onClearBoard();
              setConfirmClear(false);
            }}
            className="px-2 py-1 md:py-1.5 rounded bg-rose-500 hover:bg-rose-600 text-white font-mono text-[10px] md:text-xs font-bold cursor-pointer"
          >
            Confirm
          </button>
          <button
            type="button"
            onClick={() => setConfirmClear(false)}
            className="px-2 py-1 md:py-1.5 rounded bg-black/30 text-amber-100 font-mono text-[10px] md:text-xs cursor-pointer"
          >
            Cancel
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setConfirmClear(true)}
          aria-label="Clear chalkboard"
          title="Clear Board"
          className="px-1.5 md:px-2.5 py-1 md:py-1.5 rounded-lg bg-black/15 hover:bg-rose-500/75 border border-amber-100/15 font-mono text-[10px] md:text-xs text-amber-100 cursor-pointer transition-colors"
        >
          Clear
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile Compact Chalk Tray above Shelf */}
      <div
        className="md:hidden fixed bottom-14 left-2 z-30 px-2 py-1 rounded-xl wood-shelf-surface border border-[#4a260a]/80"
        onClick={(e) => e.stopPropagation()}
      >
        {renderChalkControls()}
      </div>

      {/* Main Wooden Classroom Shelf */}
      <footer
        aria-label="Wooden Classroom Shelf"
        className="fixed bottom-2 left-2 right-2 sm:left-4 sm:right-[240px] lg:right-[265px] z-30 h-12 md:h-[60px] rounded-xl wood-shelf-surface border border-[#4a260a]/80 px-2.5 sm:px-3.5 xl:px-5 flex items-center justify-between gap-2 xl:gap-3 select-none min-w-0"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Durgesh.OS Signature (No Start Button) */}
        <div className="flex items-center gap-2 shrink-0">
          <span
            className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-amber-300 shadow-[0_0_4px_rgba(253,224,71,0.7)]"
            aria-hidden="true"
          />
          <span className="font-hand text-sm sm:text-base md:text-[20px] text-amber-100 tracking-wide">
            Durgesh.OS
          </span>
        </div>

        {/* Centre: Application Shortcuts */}
        <nav
          aria-label="Shelf Application Shortcuts"
          className="flex items-center gap-1 sm:gap-1.5 md:gap-2"
        >
          {SHELF_APPS.map((app) => {
            const matchingWindows = openWindows.filter((w) => {
              if (app.targetApp === "explorer") {
                return (
                  w.appType === "explorer" &&
                  w.tabs?.some((t) => t.path.startsWith(app.fsPath ?? ""))
                );
              }
              return w.appType === app.targetApp;
            });

            const isOpen = matchingWindows.length > 0;
            const isFocused = matchingWindows.some(
              (w) => w.id === activeWindowId && w.state !== "minimized"
            );

            return (
              <button
                key={app.id}
                type="button"
                onClick={() => onActivateShortcut(app)}
                aria-label={app.label}
                aria-pressed={isFocused}
                className={`group relative flex flex-col items-center justify-center w-9 h-9 md:w-11 md:h-11 rounded-lg transition-transform cursor-pointer ${
                  isFocused
                    ? "bg-amber-100/25 ring-1 ring-amber-200/70 -translate-y-0.5"
                    : isOpen
                      ? "bg-black/20 hover:bg-white/15"
                      : "hover:bg-white/15 hover:-translate-y-0.5"
                }`}
              >
                <span
                  className="pointer-events-none hidden sm:block absolute -top-9 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-slate-900/95 text-amber-100 font-sans text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                  aria-hidden="true"
                >
                  {app.label}
                </span>

                <ChalkIcon
                  icon={app.icon}
                  className="w-6 h-6 md:w-7 md:h-7"
                  variant="chalkboard"
                />

                <span
                  className={`absolute bottom-0.5 w-3.5 h-0.5 rounded-full transition-opacity ${
                    isFocused
                      ? "bg-amber-300 opacity-100"
                      : isOpen
                        ? "bg-amber-100/70 opacity-100"
                        : "opacity-0"
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </nav>

        {/* Desktop Chalk Tray + Classroom Duster */}
        <div className="hidden md:flex items-center">
          {renderChalkControls()}
        </div>

        {/* Right: System Status Indicators */}
        <div className="hidden sm:flex items-center gap-2 text-amber-100/90 shrink-0">
          <span
            title="Notifications"
            className="hidden xl:flex relative items-center justify-center w-6 h-6 rounded hover:bg-white/10"
            aria-label="Notifications"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </span>

          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? "Unmute sound" : "Mute sound"}
            title={muted ? "Sound muted" : "Sound on"}
            className="hidden xl:flex items-center justify-center w-6 h-6 rounded hover:bg-white/10 cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              {muted ? (
                <line x1="23" y1="9" x2="17" y2="15" />
              ) : (
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              )}
            </svg>
          </button>

          <span className="font-mono text-[11px] md:text-[13px] text-amber-50 tabular-nums xl:pl-1.5 xl:border-l border-amber-100/20 whitespace-nowrap">
            {clockText || "--"}
          </span>
        </div>
      </footer>
    </>
  );
}
