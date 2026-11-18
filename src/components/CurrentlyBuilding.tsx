"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function CurrentlyBuilding() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const closePopup = useCallback(() => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    setIsOpen(false);
  }, []);

  const openPopup = useCallback(() => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    setIsOpen(true);
  }, []);

  // Handle outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        closePopup();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("touchstart", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [isOpen, closePopup]);

  // Handle keyboard events (Escape to close)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        closePopup();
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closePopup]);

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    hoverTimeoutRef.current = setTimeout(() => {
      openPopup();
    }, 150);
  };

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    hoverTimeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 250);
  };

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  const { currentlyBuilding } = PORTFOLIO_DATA;

  return (
    <div
      ref={containerRef}
      className="relative inline-block"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Interactive Editorial Status Pill */}
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className="group inline-flex items-center gap-2 text-xs font-mono text-charcoal hover:text-electric transition-colors cursor-pointer py-1.5 px-3 rounded-full border border-charcoal/25 bg-white hover:border-charcoal/60 shadow-xs"
      >
        <span
          className="w-2 h-2 rounded-full bg-electric animate-pulse shrink-0"
          aria-hidden="true"
        />
        <span className="font-semibold">{currentlyBuilding.label}:</span>
        <span className="text-slate-muted group-hover:text-charcoal transition-colors">
          {currentlyBuilding.project}
        </span>
        <span className="text-[10px] text-slate-muted transition-transform group-hover:translate-y-0.5 ml-0.5">
          ▾
        </span>
      </button>

      {/* Floating Status Popover */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Currently Building Details"
          className="absolute z-50 top-full mt-2 left-0 sm:left-auto sm:right-0 w-80 max-w-[calc(100vw-2.5rem)] bg-white border border-charcoal/30 shadow-xl p-5 animate-in fade-in zoom-in-95 duration-150"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-charcoal/15 pb-2.5 mb-3">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-electric" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-charcoal">
                Active Desk Status
              </span>
            </div>
            <button
              type="button"
              onClick={closePopup}
              className="text-slate-muted hover:text-charcoal text-sm font-mono leading-none p-1"
              aria-label="Close status popover"
            >
              &times;
            </button>
          </div>

          {/* Project Title */}
          <h4 className="font-sans font-bold text-sm text-charcoal mb-2 leading-snug">
            {currentlyBuilding.project}
          </h4>

          {/* Description */}
          <p className="type-caption text-charcoal/80 text-xs leading-relaxed mb-4">
            {currentlyBuilding.summary}
          </p>

          {/* Footer Metadata */}
          <div className="pt-2.5 border-t border-charcoal/10 flex items-center justify-between text-[10px] font-mono text-slate-muted">
            <span>UPDATED: {currentlyBuilding.lastUpdated}</span>
            <span className="text-charcoal font-semibold">
              (curated manual log)
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
