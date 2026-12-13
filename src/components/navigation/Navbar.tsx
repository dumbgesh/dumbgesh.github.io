"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { NAV_ITEMS, type NavItem } from "@/data/navigation";

interface NavbarProps {
  items?: NavItem[];
}

const NAV_OFFSET_PX = 56;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default function Navbar({ items = NAV_ITEMS }: NavbarProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleRatios.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(entry.target.id);
          }
        }

        if (visibleRatios.size > 0) {
          let topId: string | null = null;
          let maxRatio = -1;
          for (const [id, ratio] of visibleRatios.entries()) {
            if (ratio > maxRatio) {
              maxRatio = ratio;
              topId = id;
            }
          }
          if (topId) setActiveId(topId);
        }
      },
      {
        rootMargin: `-${NAV_OFFSET_PX}px 0px -45% 0px`,
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  const scrollToTop = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setActiveId(null);
    setIsMenuOpen(false);
    window.history.replaceState(null, "", window.location.pathname);
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  const handleNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    item: NavItem
  ) => {
    e.preventDefault();
    setActiveId(item.id);
    setIsMenuOpen(false);
    window.history.replaceState(null, "", item.href);

    const target = document.getElementById(item.id);
    if (!target) return;

    const headerHeight = headerRef.current?.offsetHeight ?? NAV_OFFSET_PX;
    const top =
      target.getBoundingClientRect().top + window.scrollY - headerHeight;

    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full bg-[#F5F4EF] border-b border-[#20252D]/10"
    >
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          onClick={scrollToTop}
          className="lowercase text-[15px] font-medium tracking-tight text-[#20252D] transition-colors duration-150 hover:text-[#20252D]/80 focus-visible:outline-2 focus-visible:outline-[#2878E8] focus-visible:outline-offset-2 rounded-xs"
        >
          dumbgesh<span className="text-[#2878E8]">.</span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                aria-current={isActive ? "location" : undefined}
                className={`text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#2878E8] focus-visible:outline-offset-2 rounded-xs ${
                  isActive
                    ? "text-[#2878E8]"
                    : "text-[#20252D]/70 hover:text-[#20252D]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile menu toggle */}
        <button
          ref={toggleButtonRef}
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          className="md:hidden text-[13px] font-medium text-[#20252D]/80 transition-colors duration-150 hover:text-[#20252D] focus-visible:outline-2 focus-visible:outline-[#2878E8] focus-visible:outline-offset-2 rounded-xs cursor-pointer"
        >
          {isMenuOpen ? "close" : "menu"}
        </button>
      </div>

      {/* Mobile navigation */}
      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="md:hidden bg-[#F5F4EF] border-t border-[#20252D]/10 px-5 py-3"
        >
          <ul className="flex flex-col gap-2.5">
            {items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item)}
                    aria-current={isActive ? "location" : undefined}
                    className={`block py-1 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#2878E8] focus-visible:outline-offset-2 rounded-xs ${
                      isActive
                        ? "text-[#2878E8]"
                        : "text-[#20252D]/70 hover:text-[#20252D]"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
