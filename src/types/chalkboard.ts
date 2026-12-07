export type ChalkColorId =
  | "white"
  | "yellow"
  | "blue"
  | "pink"
  | "orange"
  | "mint";

export interface ChalkColorOption {
  id: ChalkColorId;
  label: string;
  hex: string;
}

export const CHALK_COLORS: ChalkColorOption[] = [
  { id: "white", label: "White", hex: "#F8FAFC" },
  { id: "yellow", label: "Yellow", hex: "#FDE047" },
  { id: "blue", label: "Blue", hex: "#7DD3FC" },
  { id: "pink", label: "Pink", hex: "#F9A8D4" },
  { id: "orange", label: "Orange", hex: "#FB923C" },
  { id: "mint", label: "Mint", hex: "#86EFAC" },
];

export type ChalkStrokeSize = "sm" | "md" | "lg";

export const CHALK_STROKE_RADII: Record<ChalkStrokeSize, number> = {
  sm: 2.5,
  md: 5,
  lg: 9,
};
