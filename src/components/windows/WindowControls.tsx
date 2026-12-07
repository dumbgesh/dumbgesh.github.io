"use client";

interface WindowControlsProps {
  title: string;
  isMaximized: boolean;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  onClose: () => void;
}

export default function WindowControls({
  title,
  isMaximized,
  onMinimize,
  onToggleMaximize,
  onClose,
}: WindowControlsProps) {
  return (
    <div
      className="flex items-center gap-1.5 shrink-0"
      onPointerDown={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        onClick={onMinimize}
        aria-label={`Minimize ${title}`}
        title="Minimize"
        className="w-7 h-7 md:w-6 md:h-6 rounded-md flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-black/8 transition-colors cursor-pointer font-mono text-sm"
      >
        &minus;
      </button>

      <button
        type="button"
        onClick={onToggleMaximize}
        aria-label={isMaximized ? `Restore ${title}` : `Maximize ${title}`}
        title={isMaximized ? "Restore" : "Maximize"}
        className="hidden md:flex w-6 h-6 rounded-md items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-black/8 transition-colors cursor-pointer font-mono text-[11px]"
      >
        {isMaximized ? "❐" : "□"}
      </button>

      <button
        type="button"
        onClick={onClose}
        aria-label={`Close ${title}`}
        title="Close"
        className="w-7 h-7 md:w-6 md:h-6 rounded-md flex items-center justify-center bg-rose-100 hover:bg-rose-500 text-rose-700 hover:text-white transition-colors cursor-pointer font-mono text-sm font-bold"
      >
        &times;
      </button>
    </div>
  );
}
