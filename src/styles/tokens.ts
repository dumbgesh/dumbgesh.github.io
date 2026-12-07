export const DESKTOP_TOKENS = {
  gridCellWidth: 124,
  gridCellHeight: 128,
  gridPaddingX: 36,
  gridPaddingY: 48,
  // Reserve bottom wooden shelf + right avatar corridor
  shelfHeight: 60,
  avatarReserveWidth: 280,
  frameMarginTop: 28,
  frameMarginBottom: 76,
  frameMarginSide: 28,
} as const;

export const WINDOW_DEFAULTS = {
  explorer: { width: 820, height: 520, minWidth: 520, minHeight: 360 },
  app: { width: 520, height: 380, minWidth: 340, minHeight: 260 },
} as const;
