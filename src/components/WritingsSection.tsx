import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function WritingsSection() {
  const { writings } = PORTFOLIO_DATA;

  return (
    <section
      id="writings"
      aria-label="Writings & Dispatches"
      className="py-10 sm:py-14 border-b border-charcoal/15 bg-white"
    >
      <div className="layout-container">
        <div className="max-w-3xl">
          {/* Section Marker */}
          <div className="flex items-center gap-2 mb-2">
            <span className="text-electric font-mono text-xs font-bold uppercase tracking-widest">
              {"// 05 \u2022 DISPATCHES & ESSAYS"}
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-sans font-black tracking-tight text-charcoal mb-4">
            Thinking in{" "}
            <span className="font-editorial-italic font-normal text-electric">
              Public
            </span>
          </h2>

          <p className="type-lead text-charcoal text-base sm:text-lg leading-relaxed mb-6">
            {writings.statusNote}
          </p>

          {/* Understated Forthcoming Topics List (NO BOXES) */}
          <div className="pt-5 border-t border-charcoal/15 space-y-3">
            <span className="text-xs font-mono font-bold text-slate-muted uppercase tracking-wider block">
              Explorations taking shape:
            </span>

            <div className="flex flex-wrap gap-x-6 gap-y-2.5 font-mono text-xs text-charcoal">
              {writings.topics.map((t) => (
                <span key={t.name} className="flex items-center gap-2">
                  <span className="text-electric font-bold">&bull;</span>
                  <span className="font-sans font-semibold text-sm text-charcoal">
                    {t.name}
                  </span>
                  <span className="text-slate-muted text-xs">({t.desc})</span>
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-charcoal/10">
            <a
              href="#contact"
              className="editorial-link font-mono text-xs uppercase tracking-wider text-charcoal hover:text-electric font-bold inline-flex items-center gap-1.5"
            >
              <span>reach out if you explore similar themes</span>
              <span className="text-electric">&rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
