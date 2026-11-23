"use client";

import { useState, useRef, useEffect, useCallback, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const emptySubscribe = () => () => {};

function useMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export default function CurrentlyBuilding() {
  const [isOpen, setIsOpen] = useState(false);
  const mounted = useMounted();
  const [coords, setCoords] = useState<{
    top: number;
    left: number;
    placement: "top" | "bottom";
  }>({
    top: 0,
    left: 0,
    placement: "bottom",
  });

  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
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

  // Recalculate floating popover coordinates relative to viewport and trigger
  useEffect(() => {
    if (!isOpen) return;

    const calculatePosition = () => {
      const trigger = triggerRef.current;
      if (!trigger) return;

      const triggerRect = trigger.getBoundingClientRect();
      const popoverEl = popoverRef.current;
      const popoverHeight = popoverEl ? popoverEl.offsetHeight : 250;
      const popoverWidth = popoverEl
        ? popoverEl.offsetWidth
        : Math.min(320, window.innerWidth - 32);

      const spaceBelow = window.innerHeight - triggerRect.bottom;
      const spaceAbove = triggerRect.top;
      const gap = 8;

      // Open upward if space below is too tight and there's more room above
      const placement: "top" | "bottom" =
        spaceBelow < popoverHeight + gap + 16 && spaceAbove > spaceBelow
          ? "top"
          : "bottom";

      const top =
        placement === "bottom"
          ? triggerRect.bottom + gap
          : triggerRect.top - popoverHeight - gap;

      // Horizontal alignment clamped within viewport margins (16px from edges)
      const padding = 16;
      const maxLeft = window.innerWidth - popoverWidth - padding;
      const left = Math.max(padding, Math.min(triggerRect.left, maxLeft));

      setCoords({ top, left, placement });
    };

    calculatePosition();

    window.addEventListener("scroll", calculatePosition, true);
    window.addEventListener("resize", calculatePosition);

    return () => {
      window.removeEventListener("scroll", calculatePosition, true);
      window.removeEventListener("resize", calculatePosition);
    };
  }, [isOpen]);

  // Handle outside click (both trigger and popover)
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;
      if (
        triggerRef.current &&
        !triggerRef.current.contains(target) &&
        popoverRef.current &&
        !popoverRef.current.contains(target)
      ) {
        closePopup();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [isOpen, closePopup]);

  // Handle keyboard events (Escape to close)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closePopup();
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closePopup]);

  const handleTriggerMouseEnter = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    hoverTimeoutRef.current = setTimeout(() => {
      openPopup();
    }, 150);
  };

  const handleTriggerMouseLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    hoverTimeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 250);
  };

  const handlePopoverMouseEnter = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
  };

  const handlePopoverMouseLeave = () => {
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
    <div className="relative inline-block">
      {/* Interactive Editorial Status Pill */}
      <button
        ref={triggerRef}
        type="button"
        onClick={handleToggle}
        onMouseEnter={handleTriggerMouseEnter}
        onMouseLeave={handleTriggerMouseLeave}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className="group inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-mono text-charcoal hover:text-electric transition-colors cursor-pointer py-1 sm:py-1.5 px-2.5 sm:px-3 rounded-full border border-charcoal/25 bg-white hover:border-charcoal/60 shadow-xs max-w-full overflow-hidden"
      >
        <span
          className="w-2 h-2 rounded-full bg-electric animate-pulse shrink-0"
          aria-hidden="true"
        />
        <span className="font-semibold shrink-0">{currentlyBuilding.label}:</span>
        <span className="text-slate-muted group-hover:text-charcoal transition-colors truncate max-w-[11rem] sm:max-w-none">
          {currentlyBuilding.project}
        </span>
        <span
          className={`text-[10px] text-slate-muted transition-transform ml-0.5 shrink-0 ${
            isOpen ? "rotate-180" : "group-hover:translate-y-0.5"
          }`}
        >
          ▾
        </span>
      </button>

      {/* Floating Status Popover rendered via React Portal */}
      {mounted &&
        isOpen &&
        createPortal(
          <div
            ref={popoverRef}
            role="dialog"
            aria-label="Currently Building Details"
            onMouseEnter={handlePopoverMouseEnter}
            onMouseLeave={handlePopoverMouseLeave}
            style={{
              position: "fixed",
              top: `${coords.top}px`,
              left: `${coords.left}px`,
            }}
            className={`z-50 w-80 max-w-[calc(100vw-2rem)] bg-white border border-charcoal/30 shadow-xl p-5 select-none animate-in fade-in ${
              coords.placement === "top" ? "slide-in-from-bottom-2" : "slide-in-from-top-2"
            } duration-150`}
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
                className="text-slate-muted hover:text-charcoal text-sm font-mono leading-none p-1 cursor-pointer"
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
          </div>,
          document.body
        )}
    </div>
  );
}
