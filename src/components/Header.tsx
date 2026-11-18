"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 border-b border-charcoal/20 backdrop-blur-[2px]">
      <div className="layout-container flex items-center justify-between h-16 sm:h-[4.75rem] lg:h-[5.25rem]">
        {/* Brand / Logo */}
        <Link
          href="#home"
          className="flex items-center gap-2 group text-decoration-none focus-visible:outline-2 focus-visible:outline-electric"
        >
          <span className="font-sans font-bold text-sm sm:text-base lg:text-[17px] tracking-tight text-charcoal group-hover:text-electric transition-colors">
            Durgesh P. Mishra
          </span>
          <span className="text-slate-muted font-mono text-xs sm:text-[13px]">/</span>
          <span className="font-mono text-xs sm:text-[13px] text-slate-muted group-hover:text-charcoal transition-colors">
            dumbgesh
          </span>
        </Link>

        {/* Desktop Navigation: Clean Editorial Links */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-6 lg:gap-8 xl:gap-9"
        >
          {PORTFOLIO_DATA.navLinks.map((link, idx) => (
            <Link
              key={link.label}
              href={link.href}
              className={`text-xs sm:text-[13px] lg:text-sm font-sans tracking-normal transition-colors editorial-link-underline ${
                idx === 0
                  ? "text-electric font-semibold"
                  : "text-charcoal/80 hover:text-electric font-medium"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Hamburger Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex items-center justify-center p-2 text-charcoal hover:text-electric focus-visible:outline-2 focus-visible:outline-electric"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 8h16M4 16h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Overlay */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-x-0 top-16 sm:top-20 bottom-0 bg-white border-t border-charcoal/20 z-50 overflow-y-auto p-6 sm:p-10 flex flex-col justify-between"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <nav className="flex flex-col gap-6 pt-4">
            <span className="text-[11px] font-mono uppercase tracking-widest text-slate-muted">
              {"// INDEX \u2022 DIRECTORY"}
            </span>
            {PORTFOLIO_DATA.navLinks.map((link, idx) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-baseline justify-between text-2xl font-sans font-bold text-charcoal hover:text-electric transition-colors border-b border-charcoal/10 pb-3"
              >
                <span>{link.label}</span>
                <span className="text-xs font-mono font-normal text-slate-muted">
                  0{idx + 1}
                </span>
              </Link>
            ))}
          </nav>

          <div className="pt-6 border-t border-charcoal/20 flex flex-col gap-3">
            <a
              href={`mailto:${PORTFOLIO_DATA.contact.email}`}
              className="text-sm font-mono font-bold text-electric hover:underline"
              onClick={() => setMobileMenuOpen(false)}
            >
              mishradurgeshpranendra@gmail.com &rarr;
            </a>
            <div className="flex items-center justify-between text-xs font-mono text-slate-muted">
              <span>MUMBAI, IN</span>
              <span>VOL. 2026</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
