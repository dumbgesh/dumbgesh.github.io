import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Private Archive (/real)",
  description:
    "A private personal experience and archive for Durgesh Pranendra Mishra.",
};

export default function RealPage() {
  return (
    <main className="min-h-screen bg-canvas text-foreground flex flex-col justify-between p-6 sm:p-12 lg:p-20 font-mono">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b-2 border-charcoal pb-4">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-electric" />
          <span className="font-bold text-xs uppercase tracking-wider">
            /REAL // RESTRICTED ARCHIVE
          </span>
        </div>
        <Link
          href="/"
          className="text-xs text-charcoal hover:text-electric hover:underline underline-offset-4"
        >
          &larr; Return to Public Portfolio
        </Link>
      </div>

      {/* Main Gateway Card */}
      <div className="my-auto max-w-xl mx-auto border-2 border-charcoal p-8 sm:p-12 bg-white shadow-hard">
        <div className="flex items-center gap-2 mb-4">
          <span className="px-2 py-0.5 text-[10px] font-bold uppercase bg-yellow text-charcoal border border-charcoal">
            GATEWAY IN DEVELOPMENT
          </span>
          <span className="text-xs text-slate-muted">AUTH REQUIRED</span>
        </div>

        <h1 className="font-sans font-extrabold text-3xl sm:text-4xl text-charcoal tracking-tight mb-4">
          Personal Journal & Private Archive
        </h1>

        <p className="type-body text-charcoal mb-6 font-sans leading-relaxed">
          This route will eventually host an independent, authenticated personal
          archive containing everyday reflections, photography journals, short
          essays, and unfiltered notes.
        </p>

        <div className="p-4 bg-yellow/20 border border-charcoal/30 text-xs mb-8 space-y-2">
          <div className="font-bold text-charcoal uppercase">
            Architecture Notice:
          </div>
          <p className="text-slate-muted font-sans">
            Server-side authentication and access control infrastructure are
            being designed. No private records or entries are exposed through
            public static assets.
          </p>
        </div>

        <Link
          href="/"
          className="brutalist-button brutalist-button-primary w-full text-center text-xs py-3"
        >
          Return to Public Portfolio &rarr;
        </Link>
      </div>

      {/* Footer info */}
      <div className="border-t border-charcoal pt-4 flex flex-wrap items-center justify-between text-xs text-slate-muted">
        <span>SECURITY BOUNDARY // UNMOUNTED</span>
        <span>DURGESH PRANENDRA MISHRA</span>
      </div>
    </main>
  );
}
