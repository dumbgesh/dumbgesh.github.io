import type { Metadata } from "next";
import Link from "next/link";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "dumbgesh /real — Private Personal Space",
  description:
    "An independent, unindexed personal space for writing, essays, poetry, and reflections.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function RealPage() {
  const { writingsArchive } = PORTFOLIO_DATA;

  return (
    <main className="min-h-screen bg-canvas text-foreground flex flex-col justify-between p-6 sm:p-12 lg:p-20 font-mono">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b-2 border-charcoal pb-4">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-electric animate-pulse" />
          <span className="font-bold text-xs uppercase tracking-wider">
            /REAL // PRIVATE PERSONAL SPACE
          </span>
        </div>
        <Link
          href="/"
          className="text-xs text-charcoal hover:text-electric hover:underline underline-offset-4"
        >
          &larr; Return to Engineering Portfolio
        </Link>
      </div>

      {/* Main Container */}
      <div className="my-8 max-w-2xl mx-auto w-full space-y-8">
        {/* Gateway Notice Box */}
        <div className="border-2 border-charcoal p-6 sm:p-10 bg-white shadow-hard relative">
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="px-2 py-0.5 text-[10px] font-bold uppercase bg-yellow text-charcoal border border-charcoal">
              PERSONAL SPACE &bull; INVITE ONLY
            </span>
            <span className="text-[11px] text-slate-muted">DUMBGESH // ARCHIVE</span>
          </div>

          <h1 className="font-sans font-extrabold text-3xl sm:text-4xl text-charcoal tracking-tight mb-3">
            Thinking in Public, Poetry &amp; Notes
          </h1>

          <p className="type-body text-charcoal/90 mb-6 font-sans text-sm sm:text-base leading-relaxed">
            This space is completely separated from my professional engineering portfolio.
            It exists for writing, creative exploration, photography, poetry, and unfiltered personal reflections that do not belong on an engineering site.
          </p>

          {/* Topics in Progress (Migrated from public Writings) */}
          <div className="pt-4 border-t border-charcoal/15 space-y-3">
            <span className="text-xs font-mono font-bold text-slate-muted uppercase tracking-wider block">
              Essays &amp; Themes Taking Shape:
            </span>

            <div className="space-y-2">
              {writingsArchive.topics.map((t, idx) => (
                <div
                  key={t.name}
                  className="p-3 bg-charcoal/[0.02] border border-charcoal/10 flex items-baseline justify-between gap-3 text-xs"
                >
                  <div>
                    <span className="font-bold text-charcoal font-sans text-sm mr-2">
                      0{idx + 1}. {t.name}
                    </span>
                    <span className="text-slate-muted font-sans text-xs">
                      {t.desc}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-muted shrink-0 font-mono">
                    [drafting]
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 p-4 bg-yellow/20 border border-charcoal/30 text-xs space-y-1.5">
            <div className="font-bold text-charcoal uppercase">
              Authentication &amp; Privacy Boundary:
            </div>
            <p className="text-slate-muted font-sans leading-relaxed">
              Full personal essays, private logs, and photography are gated behind invitation keys and server-side authentication. This route is excluded from search indexes and public site navigation.
            </p>
          </div>

          <div className="mt-6">
            <Link
              href="/"
              className="brutalist-button brutalist-button-primary w-full text-center text-xs py-3 block"
            >
              Return to Engineering Portfolio &rarr;
            </Link>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="border-t border-charcoal pt-4 flex flex-wrap items-center justify-between text-xs text-slate-muted gap-4">
        <span>SECURITY BOUNDARY // ISOLATED CONTEXT</span>
        <span>DURGESH PRANENDRA MISHRA</span>
      </div>
    </main>
  );
}
