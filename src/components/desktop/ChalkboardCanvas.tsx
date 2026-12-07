"use client";

import {
  useRef,
  useEffect,
  useState,
  useCallback,
  useImperativeHandle,
  forwardRef,
} from "react";
import {
  CHALK_COLORS,
  CHALK_STROKE_RADII,
  type ChalkColorId,
  type ChalkStrokeSize,
} from "@/types/chalkboard";

import type { BoardBounds } from "./useClassroomLayout";

export interface ChalkboardHandle {
  undo: () => void;
  clear: () => void;
}

interface ChalkboardCanvasProps {
  bounds: BoardBounds;
  colorId: ChalkColorId;
  strokeSize: ChalkStrokeSize;
  isEraser: boolean;
  onHistoryChange?: (canUndo: boolean, hasDrawing: boolean) => void;
}

const MAX_UNDO_STEPS = 15;

const ChalkboardCanvas = forwardRef<ChalkboardHandle, ChalkboardCanvasProps>(
  function ChalkboardCanvas(
    { bounds, colorId, strokeSize, isEraser, onHistoryChange },
    ref
  ) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const boundsRef = useRef<BoardBounds>(bounds);
    const [cursorPos, setCursorPos] = useState<{ x: number; y: number } | null>(
      null
    );
    const [isDrawing, setIsDrawing] = useState(false);

    const isDrawingRef = useRef(false);
    const lastPtRef = useRef<{ x: number; y: number } | null>(null);
    const undoStackRef = useRef<ImageData[]>([]);
    const dprRef = useRef(1);

    const activeColorHex =
      CHALK_COLORS.find((c) => c.id === colorId)?.hex ?? "#F8FAFC";

    const notifyHistory = useCallback(() => {
      onHistoryChange?.(
        undoStackRef.current.length > 0,
        undoStackRef.current.length > 0
      );
    }, [onHistoryChange]);

    // Resize canvas with high-DPI support while preserving and scaling current drawing
    useEffect(() => {
      boundsRef.current = bounds;
      const canvas = canvasRef.current;
      if (!canvas) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      dprRef.current = dpr;

      const targetW = Math.round(bounds.width * dpr);
      const targetH = Math.round(bounds.height * dpr);

      if (canvas.width === targetW && canvas.height === targetH) return;

      const ctx = canvas.getContext("2d");
      let prevCanvas: HTMLCanvasElement | null = null;
      if (canvas.width > 0 && canvas.height > 0) {
        prevCanvas = document.createElement("canvas");
        prevCanvas.width = canvas.width;
        prevCanvas.height = canvas.height;
        prevCanvas.getContext("2d")?.drawImage(canvas, 0, 0);
      }

      canvas.width = targetW;
      canvas.height = targetH;

      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (prevCanvas) {
          ctx.drawImage(
            prevCanvas,
            0,
            0,
            prevCanvas.width,
            prevCanvas.height,
            0,
            0,
            bounds.width,
            bounds.height
          );
        }
      }
    }, [bounds]);

    useImperativeHandle(
      ref,
      () => ({
        undo: () => {
          const canvas = canvasRef.current;
          const ctx = canvas?.getContext("2d");
          if (!canvas || !ctx || undoStackRef.current.length === 0) return;

          const snapshot = undoStackRef.current.pop();
          if (snapshot) {
            ctx.putImageData(snapshot, 0, 0);
          }
          notifyHistory();
        },
        clear: () => {
          const canvas = canvasRef.current;
          const ctx = canvas?.getContext("2d");
          if (!canvas || !ctx) return;

          undoStackRef.current = [];
          ctx.save();
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.restore();
          onHistoryChange?.(false, false);
        },
      }),
      [notifyHistory, onHistoryChange]
    );

    const pushUndoSnapshot = () => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx || canvas.width === 0 || canvas.height === 0) return;

      const snap = ctx.getImageData(0, 0, canvas.width, canvas.height);
      undoStackRef.current.push(snap);
      if (undoStackRef.current.length > MAX_UNDO_STEPS) {
        undoStackRef.current.shift();
      }
      notifyHistory();
    };

    const drawChalkDab = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      radius: number,
      hex: string
    ) => {
      ctx.save();
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = hex;

      // Textured chalk grains inside stroke radius
      const grains = Math.max(8, Math.round(radius * 3.2));
      for (let i = 0; i < grains; i++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.sqrt(Math.random()) * radius;
        const gx = x + Math.cos(angle) * dist;
        const gy = y + Math.sin(angle) * dist;
        const gSize = 0.7 + Math.random() * 1.4;
        ctx.globalAlpha = 0.16 + Math.random() * 0.42;
        ctx.fillRect(gx - gSize / 2, gy - gSize / 2, gSize, gSize);
      }
      ctx.restore();
    };

    const eraseDab = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number
    ) => {
      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.ellipse(x, y, 16, 11, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawSegment = (
      from: { x: number; y: number },
      to: { x: number; y: number }
    ) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!ctx) return;

      const dist = Math.hypot(to.x - from.x, to.y - from.y);
      const stepSize = isEraser ? 4 : 1.8;
      const steps = Math.max(1, Math.ceil(dist / stepSize));
      const radius = CHALK_STROKE_RADII[strokeSize];

      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const px = from.x + (to.x - from.x) * t;
        const py = from.y + (to.y - from.y) * t;

        if (isEraser) {
          eraseDab(ctx, px, py);
        } else {
          drawChalkDab(ctx, px, py, radius, activeColorHex);
        }
      }
    };

    const getLocalCoords = (clientX: number, clientY: number) => {
      const b = boundsRef.current;
      return {
        x: clientX - b.left,
        y: clientY - b.top,
      };
    };

    const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      e.currentTarget.setPointerCapture(e.pointerId);

      pushUndoSnapshot();
      const pt = getLocalCoords(e.clientX, e.clientY);
      isDrawingRef.current = true;
      setIsDrawing(true);
      lastPtRef.current = pt;

      if (e.pointerType !== "touch") {
        setCursorPos(pt);
      }
      drawSegment(pt, pt);
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
      const pt = getLocalCoords(e.clientX, e.clientY);
      if (e.pointerType !== "touch") {
        setCursorPos(pt);
      }

      if (!isDrawingRef.current || !lastPtRef.current) return;
      drawSegment(lastPtRef.current, pt);
      lastPtRef.current = pt;
    };

    const endStroke = (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (isDrawingRef.current) {
        isDrawingRef.current = false;
        setIsDrawing(false);
        lastPtRef.current = null;
      }
      if (e.pointerType === "touch") {
        setCursorPos(null);
      }
    };

    return (
      <div
        style={{
          left: `${bounds.left}px`,
          top: `${bounds.top}px`,
          width: `${bounds.width}px`,
          height: `${bounds.height}px`,
        }}
        className="absolute z-[5] overflow-hidden"
      >
        <canvas
          ref={canvasRef}
          aria-label="Interactive Chalkboard Drawing Layer"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endStroke}
          onPointerCancel={endStroke}
          onPointerLeave={() => {
            if (!isDrawingRef.current) {
              setCursorPos(null);
            }
          }}
          className="w-full h-full block touch-none cursor-none"
        />

        {/* Custom Chalk / Duster Cursor */}
        {cursorPos && (
          <div
            style={{
              transform: `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0)`,
            }}
            className="pointer-events-none absolute top-0 left-0 z-10"
            aria-hidden="true"
          >
            {/* Subtle Contact Halo While Drawing */}
            {isDrawing && (
              <span
                style={{
                  borderColor: isEraser ? "#FDE68A" : activeColorHex,
                }}
                className="absolute -left-3 -top-3 w-6 h-6 rounded-full border-2 opacity-60 scale-95"
              />
            )}

            {isEraser ? (
              /* Classroom Duster Cursor */
              <svg
                className={`w-7 h-7 -translate-x-1/2 -translate-y-1/2 drop-shadow-md transition-transform ${
                  isDrawing ? "scale-90 -rotate-6" : ""
                }`}
                viewBox="0 0 28 28"
                fill="none"
              >
                <rect
                  x="4"
                  y="7"
                  width="20"
                  height="9"
                  rx="2"
                  fill="#8D5524"
                  stroke="#3E2008"
                  strokeWidth="1.5"
                />
                <rect
                  x="5"
                  y="16"
                  width="18"
                  height="5"
                  rx="1"
                  fill="#E5E7EB"
                  stroke="#475569"
                  strokeWidth="1.2"
                />
              </svg>
            ) : (
              /* Angled Chalk Stick Cursor */
              <svg
                className={`w-6 h-6 -translate-x-0.5 -translate-y-5 drop-shadow-md transition-transform ${
                  isDrawing ? "scale-90" : ""
                }`}
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M3 20 L6 14 L18 2 L22 6 L10 18 Z"
                  fill={activeColorHex}
                  stroke="#1E293B"
                  strokeWidth="1.3"
                  strokeLinejoin="round"
                />
                <path d="M5 17 L7 19" stroke="#94A3B8" strokeWidth="1" />
              </svg>
            )}
          </div>
        )}
      </div>
    );
  }
);

export default ChalkboardCanvas;
