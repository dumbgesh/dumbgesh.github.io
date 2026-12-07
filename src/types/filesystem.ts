export type FsNodeKind = "folder" | "document" | "project" | "app" | "image";

export type ChalkIconKey =
  | "home"
  | "about-me"
  | "projects"
  | "experiments"
  | "game-center"
  | "connect"
  | "terminal"
  | "recycle-bin"
  | "folder"
  | "document"
  | "project"
  | "image";

export interface FsNode {
  id: string;
  name: string;
  path: string;
  kind: FsNodeKind;
  icon: ChalkIconKey;
  description: string;
  updatedAt: string;
  // Document / preview fields
  fileType?: string;
  previewText?: string;
  // Project link (single source of truth in src/data/projects.ts)
  projectId?: string;
  technologies?: string[];
  status?: string;
  accentColor?: string;
  // App launcher target
  appTarget?: "game-center" | "connect" | "terminal";
  // Folder children
  children?: FsNode[];
}
