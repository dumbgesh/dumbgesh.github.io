"use client";

import { ChalkIcon } from "@/components/icons/ChalkIcons";
import type { DesktopIconConfig } from "@/types/desktop";

interface DesktopIconProps {
  config: DesktopIconConfig;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onOpen: (config: DesktopIconConfig) => void;
}

export default function DesktopIcon({
  config,
  isSelected,
  onSelect,
  onOpen,
}: DesktopIconProps) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onSelect(config.id);
      }}
      onDoubleClick={(e) => {
        e.stopPropagation();
        onOpen(config);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          onOpen(config);
        }
      }}
      aria-pressed={isSelected}
      className={`group flex flex-col items-center justify-center gap-1.5 p-2 md:p-2.5 w-24 md:w-[120px] min-h-[92px] md:min-h-[114px] rounded-xl border select-none cursor-pointer transition-colors ${
        isSelected
          ? "bg-white/18 border-amber-300/75 shadow-[0_4px_12px_rgba(0,0,0,0.22)]"
          : "bg-transparent border-transparent hover:bg-white/10 hover:border-white/25"
      }`}
    >
      <div className="transition-transform duration-150 group-hover:-translate-y-0.5">
        <ChalkIcon
          icon={config.icon}
          className="w-12 h-12 md:w-[60px] md:h-[60px]"
          variant="chalkboard"
        />
      </div>
      <span
        className={`font-hand text-[15px] md:text-[18px] leading-tight text-center tracking-wide whitespace-nowrap px-1.5 py-0.5 rounded ${
          isSelected
            ? "bg-amber-300 text-slate-900 font-semibold"
            : "text-slate-50 drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)]"
        }`}
      >
        {config.label}
      </span>
    </button>
  );
}
