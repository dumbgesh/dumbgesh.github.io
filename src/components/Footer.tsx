import Link from "next/link";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function Footer() {
  const { identity } = PORTFOLIO_DATA;

  return (
    <footer
      aria-label="Publication Colophon and Footer"
      className="bg-white py-10 sm:py-12 lg:py-14 text-charcoal font-mono border-t border-charcoal/15"
    >
      <div className="layout-container">
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-6 pb-6 sm:pb-8 border-b border-charcoal/10 text-xs sm:text-[13px]">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="font-bold text-sm sm:text-base tracking-tight">
                {identity.name}
              </span>
              <span className="text-slate-muted">({identity.handle})</span>
            </div>
            <p className="text-slate-muted font-sans text-xs sm:text-sm max-w-md leading-relaxed">
              Data Science student interested in AI/ML engineering, backend plumbing, and building useful software.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-slate-muted text-[11px] sm:text-xs">
            <span>Minimalist Chaos &bull; Experimental Editorial</span>
            <span>Geist Sans, Geist Mono &amp; Georgia</span>
            <Link
              href="/real"
              className="text-charcoal hover:text-electric transition-colors"
            >
              /real [private archive] &rarr;
            </Link>
          </div>
        </div>

        <div className="pt-6 flex flex-wrap items-center justify-between text-xs font-mono text-slate-muted gap-4">
          <span>&copy; 2026 Durgesh Mishra. All rights reserved.</span>
          <a
            href="#home"
            className="text-charcoal hover:text-electric transition-colors flex items-center gap-1"
          >
            <span>back to top</span>
            <span>&uarr;</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
