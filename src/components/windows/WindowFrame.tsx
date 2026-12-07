"use client";

import type { ReactNode, RefObject } from "react";
import WindowControls from "./WindowControls";
import type { OsWindow, WindowBounds } from "@/types/window";

type ResizeDirection = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";

interface WindowFrameProps {
  win: OsWindow;
  isActive: boolean;
  workspaceRef: RefObject<HTMLElement | null>;
  onFocus: (id: string) => void;
  onMinimize: (id: string) => void;
  onToggleMaximize: (id: string) => void;
  onClose: (id: string) => void;
  onUpdateBounds: (id: string, bounds: WindowBounds) => void;
  children: ReactNode;
}

const RESIZE_HANDLES: { dir: ResizeDirection; className: string }[] = [
  { dir: "n", className: "top-0 left-3 right-3 h-1.5 cursor-ns-resize" },
  { dir: "s", className: "bottom-0 left-3 right-3 h-1.5 cursor-ns-resize" },
  { dir: "e", className: "right-0 top-3 bottom-3 w-1.5 cursor-ew-resize" },
  { dir: "w", className: "left-0 top-3 bottom-3 w-1.5 cursor-ew-resize" },
  { dir: "nw", className: "top-0 left-0 w-3.5 h-3.5 cursor-nwse-resize" },
  { dir: "ne", className: "top-0 right-0 w-3.5 h-3.5 cursor-nesw-resize" },
  { dir: "sw", className: "bottom-0 left-0 w-3.5 h-3.5 cursor-nesw-resize" },
  { dir: "se", className: "bottom-0 right-0 w-3.5 h-3.5 cursor-nwse-resize" },
];

export default function WindowFrame({
  win,
  isActive,
  workspaceRef,
  onFocus,
  onMinimize,
  onToggleMaximize,
  onClose,
  onUpdateBounds,
  children,
}: WindowFrameProps) {
  if (win.state === "closed" || win.state === "minimized") {
    return null;
  }

  const isMaximized = win.state === "maximized";

  const getWorkspaceSize = () => {
    const rect = workspaceRef.current?.getBoundingClientRect();
    return {
      width: rect ? rect.width : window.innerWidth,
      height: rect ? rect.height : window.innerHeight,
    };
  };

  const handleTitlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    onFocus(win.id);
    if (window.innerWidth < 768 || isMaximized) return;
    if (e.button !== 0 && e.pointerType === "mouse") return;

    e.preventDefault();
    const startX = e.clientX;
    const startY = e.clientY;
    const initial = { ...win.bounds };
    const { width: wsW, height: wsH } = getWorkspaceSize();

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;

      const minX = 16;
      const maxX = Math.max(minX, wsW - initial.width - 16);
      const minY = 16;
      const maxY = Math.max(minY, wsH - 64 - 40);

      onUpdateBounds(win.id, {
        ...initial,
        x: Math.round(Math.max(minX, Math.min(initial.x + dx, maxX))),
        y: Math.round(Math.max(minY, Math.min(initial.y + dy, maxY))),
      });
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const handleResizePointerDown = (
    dir: ResizeDirection,
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    e.stopPropagation();
    e.preventDefault();
    onFocus(win.id);
    if (window.innerWidth < 768 || isMaximized) return;

    const startX = e.clientX;
    const startY = e.clientY;
    const initial = { ...win.bounds };
    const { width: wsW, height: wsH } = getWorkspaceSize();

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      let { x, y, width, height } = initial;

      if (dir.includes("e")) {
        width = Math.max(win.minWidth, Math.min(initial.width + dx, wsW - x - 16));
      }
      if (dir.includes("s")) {
        height = Math.max(win.minHeight, Math.min(initial.height + dy, wsH - y - 64));
      }
      if (dir.includes("w")) {
        const rightEdge = initial.x + initial.width;
        const nextX = Math.max(16, Math.min(initial.x + dx, rightEdge - win.minWidth));
        width = rightEdge - nextX;
        x = nextX;
      }
      if (dir.includes("n")) {
        const bottomEdge = initial.y + initial.height;
        const nextY = Math.max(16, Math.min(initial.y + dy, bottomEdge - win.minHeight));
        height = bottomEdge - nextY;
        y = nextY;
      }

      onUpdateBounds(win.id, {
        x: Math.round(x),
        y: Math.round(y),
        width: Math.round(width),
        height: Math.round(height),
      });
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const desktopVars = isMaximized
    ? undefined
    : ({
        "--os-win-x": `${win.bounds.x}px`,
        "--os-win-y": `${win.bounds.y}px`,
        "--os-win-w": `${win.bounds.width}px`,
        "--os-win-h": `${win.bounds.height}px`,
      } as React.CSSProperties);

  return (
    <section
      role="dialog"
      aria-label={`${win.title} Window`}
      style={{
        zIndex: win.zIndex,
        ...desktopVars,
      }}
      onPointerDown={() => onFocus(win.id)}
      onClick={(e) => e.stopPropagation()}
      className={
        isMaximized
          ? "fixed inset-x-0 top-0 bottom-14 md:inset-x-7 md:top-7 md:bottom-16 flex flex-col bg-os-cream text-os-ink md:rounded-xl border border-slate-900/15 shadow-[0_18px_40px_rgba(15,23,42,0.28)] overflow-hidden"
          : `fixed inset-x-0 top-0 bottom-14 md:inset-auto md:absolute md:left-[var(--os-win-x)] md:top-[var(--os-win-y)] md:w-[var(--os-win-w)] md:h-[var(--os-win-h)] flex flex-col bg-os-cream text-os-ink md:rounded-xl border transition-shadow duration-150 overflow-hidden ${
              isActive
                ? "border-slate-900/20 shadow-[0_18px_40px_rgba(15,23,42,0.26)]"
                : "border-slate-900/10 shadow-[0_8px_20px_rgba(15,23,42,0.14)] opacity-95"
            } ${!isActive ? "hidden md:flex" : "flex"}`
      }
    >
      {/* Restrained Classroom Light Title Bar */}
      <div
        onPointerDown={handleTitlePointerDown}
        onDoubleClick={() => {
          if (window.innerWidth >= 768) {
            onToggleMaximize(win.id);
          }
        }}
        className={`h-10 px-3.5 border-b border-slate-900/10 flex items-center justify-between gap-2 select-none shrink-0 md:cursor-grab md:active:cursor-grabbing ${win.accentBg}`}
      >
        <div className="flex items-center gap-2 min-w-0">
          {/* Mobile Back / Minimize Control */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onMinimize(win.id);
            }}
            aria-label={`Back from ${win.title}`}
            className="md:hidden px-2 py-0.5 rounded-md bg-white/75 border border-slate-900/10 text-xs font-medium text-slate-700 cursor-pointer"
          >
            &larr; Back
          </button>

          <span
            className={`w-2.5 h-2.5 rounded-full shrink-0 ${
              isActive ? "bg-os-orange" : "bg-slate-400"
            }`}
            aria-hidden="true"
          />
          <span className="font-sans font-semibold text-xs sm:text-sm text-slate-800 truncate">
            {win.title}
          </span>
        </div>

        <WindowControls
          title={win.title}
          isMaximized={isMaximized}
          onMinimize={() => onMinimize(win.id)}
          onToggleMaximize={() => onToggleMaximize(win.id)}
          onClose={() => onClose(win.id)}
        />
      </div>

      {/* Window Body */}
      <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
        {children}
      </div>

      {/* Desktop 8-way Resize Handles */}
      {!isMaximized &&
        RESIZE_HANDLES.map(({ dir, className }) => (
          <div
            key={dir}
            onPointerDown={(e) => handleResizePointerDown(dir, e)}
            className={`hidden md:block absolute z-20 ${className}`}
            aria-hidden="true"
          />
        ))}
    </section>
  );
}
