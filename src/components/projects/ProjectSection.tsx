import type { ReactNode } from "react";
import { PROJECT_ACCENT_TOKENS, type ProjectAccent } from "@/types/project";

interface ProjectSectionProps {
  index: string;
  title: string;
  accent: ProjectAccent;
  children: ReactNode;
}

export default function ProjectSection({
  index,
  title,
  accent,
  children,
}: ProjectSectionProps) {
  const accentTokens = PROJECT_ACCENT_TOKENS[accent];

  return (
    <section className="space-y-2.5 pt-4 border-t border-white/10">
      <div className="flex items-center gap-2">
        <span
          className={`font-mono text-[11px] font-bold ${accentTokens.text}`}
        >
          {index}
        </span>
        <span className="text-ink-muted font-mono text-[11px]">&mdash;</span>
        <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-ink-primary">
          {title}
        </h3>
      </div>
      <div className="text-xs sm:text-[13px] text-ink-primary/90 leading-relaxed space-y-2.5">
        {children}
      </div>
    </section>
  );
}
