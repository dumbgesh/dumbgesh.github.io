import type { ChalkIconKey } from "./filesystem";

export type DesktopTargetApp =
  | "explorer"
  | "projects"
  | "about-me"
  | "experiments"
  | "recycle-bin"
  | "game-center"
  | "connect"
  | "terminal";

export interface DesktopIconConfig {
  id: string;
  label: string;
  icon: ChalkIconKey;
  targetApp: DesktopTargetApp;
  fsPath?: string;
}

export interface ShelfAppConfig {
  id: string;
  label: string;
  icon: ChalkIconKey;
  targetApp: DesktopTargetApp;
  fsPath?: string;
}
