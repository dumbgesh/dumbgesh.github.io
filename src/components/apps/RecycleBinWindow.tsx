"use client";

import { ChalkIcon } from "@/components/icons/ChalkIcons";
import { AppHeader } from "./AppShellPrimitives";

export default function RecycleBinWindow() {
  return (
    <div className="flex-1 min-h-0 flex flex-col bg-[#FFFDF8] text-slate-900">
      <AppHeader
        title="Recycle Bin"
        subtitle="Temporary holding space for discarded items."
        badge="0 items"
        accentDotClass="bg-slate-400"
      />

      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center gap-3">
        <div className="p-4 rounded-2xl bg-os-cream border border-slate-900/10">
          <ChalkIcon icon="recycle-bin" className="w-12 h-12" variant="light" />
        </div>
        <h2 className="font-hand text-2xl text-slate-700">
          Recycle Bin is empty
        </h2>
        <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
          No discarded chalk sketches or deleted workspace items.
        </p>
      </div>
    </div>
  );
}
