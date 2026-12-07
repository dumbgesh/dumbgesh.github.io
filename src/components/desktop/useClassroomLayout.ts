"use client";

import { useState, useEffect } from "react";

export interface BoardBounds {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface ClassroomMetrics {
  boardBounds: BoardBounds;
  avatarBottom: number;
  avatarRight: number;
}

interface NormalizedRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

interface BackgroundMetrics {
  natW: number;
  natH: number;
  boardNorm: NormalizedRect;
}

// Instant defaults matching 2172x724 background.png before image pixel scan finishes
const DEFAULT_BG_METRICS: BackgroundMetrics = {
  natW: 2172,
  natH: 724,
  boardNorm: {
    left: 0.1593,
    top: 0.1436,
    right: 0.8407,
    bottom: 0.6975,
  },
};

function detectChalkboardNorm(img: HTMLImageElement): NormalizedRect | null {
  const natW = img.naturalWidth;
  const natH = img.naturalHeight;
  if (!natW || !natH) return null;

  const sampleW = Math.min(360, natW);
  const sampleH = Math.max(1, Math.round(sampleW * (natH / natW)));

  const canvas = document.createElement("canvas");
  canvas.width = sampleW;
  canvas.height = sampleH;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;

  ctx.drawImage(img, 0, 0, sampleW, sampleH);
  const { data } = ctx.getImageData(0, 0, sampleW, sampleH);

  const rowCounts = new Int32Array(sampleH);
  const colCounts = new Int32Array(sampleW);

  for (let y = 0; y < sampleH; y++) {
    for (let x = 0; x < sampleW; x++) {
      const idx = (y * sampleW + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      // Dark chalkboard green (excludes lime-green walls where r > 120)
      if (r < 65 && g > 65 && b > 40 && g > r + 20 && b <= g * 1.05) {
        rowCounts[y]++;
        colCounts[x]++;
      }
    }
  }

  const minRowPixels = Math.max(8, Math.round(sampleW * 0.15));
  const minColPixels = Math.max(8, Math.round(sampleH * 0.15));

  let topPx = -1;
  let bottomPx = -1;
  for (let y = 0; y < sampleH; y++) {
    if (rowCounts[y] >= minRowPixels) {
      if (topPx === -1) topPx = y;
      bottomPx = y;
    }
  }

  let leftPx = -1;
  let rightPx = -1;
  for (let x = 0; x < sampleW; x++) {
    if (colCounts[x] >= minColPixels) {
      if (leftPx === -1) leftPx = x;
      rightPx = x;
    }
  }

  if (leftPx === -1 || rightPx <= leftPx || topPx === -1 || bottomPx <= topPx) {
    return null;
  }

  // Slight inward padding (0.4%) so icons and chalk strokes stay clear of the bamboo frame
  return {
    left: Math.min(0.45, leftPx / sampleW + 0.004),
    top: Math.min(0.45, topPx / sampleH + 0.004),
    right: Math.max(0.55, (rightPx + 1) / sampleW - 0.004),
    bottom: Math.max(0.55, (bottomPx + 1) / sampleH - 0.004),
  };
}

export function computeClassroomMetrics(
  vw: number,
  vh: number,
  bg: BackgroundMetrics
): ClassroomMetrics {
  // Mirror CSS `object-cover object-bottom` (`50% 100%`) scaling
  const scale = Math.max(vw / bg.natW, vh / bg.natH);
  const renderedW = bg.natW * scale;
  const renderedH = bg.natH * scale;
  const imgLeft = (vw - renderedW) / 2;
  const imgTop = vh - renderedH;

  const rawLeft = imgLeft + bg.boardNorm.left * renderedW;
  const rawRight = imgLeft + bg.boardNorm.right * renderedW;
  const rawTop = imgTop + bg.boardNorm.top * renderedH;
  const rawBottom = imgTop + bg.boardNorm.bottom * renderedH;

  const edgePad = vw < 640 ? 12 : 18;
  const left = Math.round(Math.max(edgePad, rawLeft));
  const right = Math.round(Math.min(vw - edgePad, rawRight));
  const top = Math.round(Math.max(12, rawTop));
  const bottom = Math.round(Math.min(vh - 86, rawBottom));

  return {
    boardBounds: {
      left,
      top,
      width: Math.max(200, right - left),
      height: Math.max(140, bottom - top),
    },
    avatarBottom: Math.max(18, Math.min(34, Math.round(renderedH * 0.03))),
    avatarRight: vw >= 1024 ? 64 : vw >= 640 ? 44 : 16,
  };
}

export function useClassroomLayout(): ClassroomMetrics {
  const [bgMetrics, setBgMetrics] =
    useState<BackgroundMetrics>(DEFAULT_BG_METRICS);
  const [viewport, setViewport] = useState<{ vw: number; vh: number }>({
    vw: 1440,
    vh: 900,
  });

  useEffect(() => {
    const updateViewport = () => {
      setViewport({ vw: window.innerWidth, vh: window.innerHeight });
    };
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.src = "/assets/bg/background.png";
    img.onload = () => {
      if (!active || !img.naturalWidth || !img.naturalHeight) return;
      const detected = detectChalkboardNorm(img);
      setBgMetrics({
        natW: img.naturalWidth,
        natH: img.naturalHeight,
        boardNorm: detected ?? DEFAULT_BG_METRICS.boardNorm,
      });
    };
    return () => {
      active = false;
    };
  }, []);

  return computeClassroomMetrics(viewport.vw, viewport.vh, bgMetrics);
}
