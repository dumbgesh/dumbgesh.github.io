export type OsWindowAppType =
  | "explorer"
  | "projects"
  | "project-detail"
  | "about-me"
  | "experiments"
  | "recycle-bin"
  | "game-center"
  | "connect"
  | "terminal";

export type OsWindowState = "normal" | "minimized" | "maximized" | "closed";

export interface WindowBounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ExplorerTabState {
  id: string;
  path: string;
  history: string[];
  historyIndex: number;
  selectedNodePath: string | null;
}

export interface OsWindow {
  id: string;
  appType: OsWindowAppType;
  title: string;
  state: OsWindowState;
  restoreState: "normal" | "maximized";
  bounds: WindowBounds;
  minWidth: number;
  minHeight: number;
  zIndex: number;
  accentBg: string;
  // Explorer-specific state
  tabs?: ExplorerTabState[];
  activeTabId?: string;
  // Project-detail specific state
  projectId?: string;
}
