import type { ReactNode } from "react";

interface AppHeaderProps {
  title: string;
  subtitle: string;
  badge?: string;
  accentDotClass?: string;
  children?: ReactNode;
}

export function AppHeader({
  title,
  subtitle,
  badge,
  accentDotClass = "bg-os-orange",
  children,
}: AppHeaderProps) {
  return (
    <header className="px-5 sm:px-8 pt-6 pb-5 bg-os-cream border-b border-slate-900/8 shrink-0">
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span
              className={`w-2.5 h-2.5 rounded-full shrink-0 ${accentDotClass}`}
              aria-hidden="true"
            />
            <h1 className="font-sans font-bold text-2xl sm:text-3xl tracking-tight text-slate-900">
              {title}
            </h1>
          </div>
          {badge && (
            <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-os-yellow border border-amber-300/70 text-amber-950 font-medium">
              {badge}
            </span>
          )}
        </div>
        <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
        {children}
      </div>
    </header>
  );
}

export function AppSectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-900/8 pb-1.5">
      {children}
    </h2>
  );
}
