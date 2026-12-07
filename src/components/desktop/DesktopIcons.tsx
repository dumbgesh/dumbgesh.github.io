"use client";

import DesktopIcon from "./DesktopIcon";
import type { DesktopIconConfig } from "@/types/desktop";
import type { BoardBounds } from "./useClassroomLayout";

/**
 * Fixed Durgesh.OS desktop icon arrangement:
 * Row 1: Projects, Terminal, Connect, About Me
 * Row 2: Experiments, Recycle Bin, Game Center
 */
export const DESKTOP_ICONS: DesktopIconConfig[] = [
  {
    id: "projects",
    label: "Projects",
    icon: "projects",
    targetApp: "projects",
  },
  {
    id: "terminal",
    label: "Terminal",
    icon: "terminal",
    targetApp: "terminal",
  },
  {
    id: "connect",
    label: "Connect",
    icon: "connect",
    targetApp: "connect",
  },
  {
    id: "about-me",
    label: "About Me",
    icon: "about-me",
    targetApp: "about-me",
  },
  {
    id: "experiments",
    label: "Experiments",
    icon: "experiments",
    targetApp: "experiments",
  },
  {
    id: "recycle-bin",
    label: "Recycle Bin",
    icon: "recycle-bin",
    targetApp: "recycle-bin",
  },
  {
    id: "game-center",
    label: "Game Center",
    icon: "game-center",
    targetApp: "game-center",
  },
];

interface DesktopIconsProps {
  boardBounds: BoardBounds;
  selectedId: string | null;
  onSelect: (id: string) => void;
  onOpen: (config: DesktopIconConfig) => void;
}

export default function DesktopIcons({
  boardBounds,
  selectedId,
  onSelect,
  onOpen,
}: DesktopIconsProps) {
  const padX = boardBounds.width < 520 ? 10 : 20;
  const padY = boardBounds.height < 320 ? 10 : 18;

  return (
    <nav
      aria-label="Desktop Icons"
      style={{
        left: boardBounds.left + padX,
        top: boardBounds.top + padY,
        maxWidth: Math.max(180, boardBounds.width - padX * 2),
        maxHeight: Math.max(120, boardBounds.height - padY * 2),
      }}
      className="fixed z-10 grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-3 md:gap-4 w-fit"
    >
      {DESKTOP_ICONS.map((iconCfg) => (
        <DesktopIcon
          key={iconCfg.id}
          config={iconCfg}
          isSelected={selectedId === iconCfg.id}
          onSelect={onSelect}
          onOpen={onOpen}
        />
      ))}
    </nav>
  );
}
