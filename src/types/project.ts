export type ProjectCategory = "featured" | "uncooked-dishes" | "more";

export type ProjectAccent =
  | "violet"
  | "teal"
  | "coral"
  | "amber"
  | "blue"
  | "emerald"
  | "orange"
  | "plum"
  | "slate";

export interface ProjectOverview {
  what: string;
  problem: string;
  why: string;
}

export interface ProjectFeatures {
  implemented: string[];
  planned?: string[];
}

export interface ProjectArchitecture {
  stack: string[];
  languages: string[];
  summary: string;
  components?: string[];
}

export interface ProjectStatusInfo {
  completed: string[];
  current: string;
  future?: string[];
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  category: ProjectCategory;
  status: string;
  accent: ProjectAccent;
  shortDescription: string;
  overview: ProjectOverview;
  features: ProjectFeatures;
  architecture: ProjectArchitecture;
  challengesAndLearnings: string[];
  projectStatus: ProjectStatusInfo;
  repositoryUrl?: string;
  liveDemoUrl?: string;
  isPlaceholder?: boolean;
}

export interface AccentStyleTokens {
  label: string;
  dotBg: string;
  text: string;
  border: string;
  softBg: string;
}

export const PROJECT_ACCENT_TOKENS: Record<ProjectAccent, AccentStyleTokens> = {
  violet: {
    label: "Electric Violet",
    dotBg: "bg-violet-400",
    text: "text-violet-300",
    border: "border-violet-400/50",
    softBg: "bg-violet-500/10",
  },
  teal: {
    label: "Teal",
    dotBg: "bg-teal-400",
    text: "text-teal-300",
    border: "border-teal-400/50",
    softBg: "bg-teal-500/10",
  },
  coral: {
    label: "Coral",
    dotBg: "bg-rose-400",
    text: "text-rose-300",
    border: "border-rose-400/50",
    softBg: "bg-rose-500/10",
  },
  amber: {
    label: "Amber",
    dotBg: "bg-amber-400",
    text: "text-amber-300",
    border: "border-amber-400/50",
    softBg: "bg-amber-500/10",
  },
  blue: {
    label: "Blue",
    dotBg: "bg-sky-400",
    text: "text-sky-300",
    border: "border-sky-400/50",
    softBg: "bg-sky-500/10",
  },
  emerald: {
    label: "Emerald",
    dotBg: "bg-emerald-400",
    text: "text-emerald-300",
    border: "border-emerald-400/50",
    softBg: "bg-emerald-500/10",
  },
  orange: {
    label: "Ubuntu Orange",
    dotBg: "bg-orange-400",
    text: "text-orange-300",
    border: "border-orange-400/50",
    softBg: "bg-orange-500/10",
  },
  plum: {
    label: "Plum",
    dotBg: "bg-fuchsia-400",
    text: "text-fuchsia-300",
    border: "border-fuchsia-400/50",
    softBg: "bg-fuchsia-500/10",
  },
  slate: {
    label: "Slate",
    dotBg: "bg-slate-400",
    text: "text-slate-300",
    border: "border-slate-400/40",
    softBg: "bg-slate-500/10",
  },
};
