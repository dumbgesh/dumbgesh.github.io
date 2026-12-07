"use client";

import { useState } from "react";
import { ChalkIcon } from "@/components/icons/ChalkIcons";
import { AppHeader, AppSectionHeading } from "./AppShellPrimitives";

export default function GameCenterWindow() {
  const [selectedGame, setSelectedGame] = useState<"snake" | "chalk-sketch">(
    "snake"
  );

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-[#FFFDF8] text-slate-900 overflow-y-auto os-scroll">
      <AppHeader
        title="Game Center"
        subtitle="Classroom arcade launcher for mini-games and score challenges."
        badge="Arcade Launcher"
        accentDotClass="bg-orange-400"
      />

      <div className="px-5 sm:px-8 py-6 space-y-6 max-w-4xl">
        <AppSectionHeading>Available Games</AppSectionHeading>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Snake Game Launcher Card */}
          <button
            type="button"
            onClick={() => setSelectedGame("snake")}
            aria-pressed={selectedGame === "snake"}
            className={`text-left rounded-2xl border p-5 transition-all cursor-pointer space-y-4 ${
              selectedGame === "snake"
                ? "bg-white ring-2 ring-os-orange border-os-orange shadow-sm"
                : "bg-white border-slate-900/10 hover:border-slate-900/25"
            }`}
          >
            <div className="h-28 rounded-xl bg-[#214b3c] border-4 border-[#8b5a2b] p-3 flex flex-col justify-between">
              <div className="flex items-center justify-between font-mono text-[10px] text-amber-200">
                <span>SNAKE.OS</span>
                <span>UPCOMING</span>
              </div>
              <div className="flex items-center gap-1.5 my-auto">
                <span className="w-3 h-3 rounded-xs bg-emerald-400" />
                <span className="w-3 h-3 rounded-xs bg-emerald-400" />
                <span className="w-3 h-3 rounded-xs bg-emerald-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400 ml-6" />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-sans font-bold text-base text-slate-900">
                  Classroom Snake
                </h3>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-orange-100 text-orange-800">
                  Coming Soon
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Classic Snake arcade cabinet with high-score tracking — scheduled for a future Durgesh.OS phase.
              </p>
            </div>
          </button>

          {/* Chalkboard Sketch Info Card */}
          <button
            type="button"
            onClick={() => setSelectedGame("chalk-sketch")}
            aria-pressed={selectedGame === "chalk-sketch"}
            className={`text-left rounded-2xl border p-5 transition-all cursor-pointer space-y-4 ${
              selectedGame === "chalk-sketch"
                ? "bg-white ring-2 ring-os-orange border-os-orange shadow-sm"
                : "bg-white border-slate-900/10 hover:border-slate-900/25"
            }`}
          >
            <div className="h-28 rounded-xl bg-os-yellow/65 border border-amber-300/70 p-3 flex items-center justify-center">
              <ChalkIcon icon="game-center" className="w-12 h-12" variant="light" />
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-sans font-bold text-base text-slate-900">
                  Freehand Chalkboard
                </h3>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  Playable on Desktop
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Pick any chalk colour or the classroom duster from the wooden shelf to draw directly on the desktop chalkboard.
              </p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
