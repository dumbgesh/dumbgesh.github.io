"use client";

/* eslint-disable @next/next/no-img-element */

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import {
  HERO_CAROUSEL_SLIDES,
  type HeroCarouselSlide,
} from "@/data/heroCarousel";

interface HeroCarouselProps {
  slides?: HeroCarouselSlide[];
  intervalMs?: number;
}

interface CardPose {
  x: number;
  y: number;
  rotate: number;
  scale: number;
  zIndex: number;
  opacity: number;
  shadow: string;
  borderOpacity: number;
  tintOpacity: number;
}

interface StackTransition {
  cardIndex: number;
  targetIndex: number;
  direction: "next" | "prev";
  phase: "peel" | "tuck";
}

const DEFAULT_INTERVAL_MS = 2600;
const SWIPE_THRESHOLD_PX = 36;
const PEEL_DURATION_MS = 230;
const TUCK_DURATION_MS = 280;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

// Loose, asymmetric hand-held photograph poses for each stack depth
const STACK_POSES: CardPose[] = [
  {
    x: 0,
    y: 0,
    rotate: -0.6,
    scale: 1,
    zIndex: 30,
    opacity: 1,
    shadow:
      "0 14px 30px -10px rgba(32, 37, 45, 0.16), 0 4px 10px -4px rgba(32, 37, 45, 0.08)",
    borderOpacity: 0.85,
    tintOpacity: 0,
  },
  {
    x: 14,
    y: 7,
    rotate: 3.2,
    scale: 0.975,
    zIndex: 20,
    opacity: 1,
    shadow: "0 10px 22px -10px rgba(32, 37, 45, 0.12)",
    borderOpacity: 0.65,
    tintOpacity: 0.28,
  },
  {
    x: -13,
    y: 11,
    rotate: -3.8,
    scale: 0.95,
    zIndex: 15,
    opacity: 1,
    shadow: "0 8px 18px -10px rgba(32, 37, 45, 0.1)",
    borderOpacity: 0.52,
    tintOpacity: 0.45,
  },
  {
    x: 8,
    y: -6,
    rotate: 1.9,
    scale: 0.925,
    zIndex: 10,
    opacity: 0.92,
    shadow: "0 6px 14px -10px rgba(32, 37, 45, 0.08)",
    borderOpacity: 0.42,
    tintOpacity: 0.6,
  },
  {
    x: -5,
    y: 4,
    rotate: -1.6,
    scale: 0.91,
    zIndex: 5,
    opacity: 0.8,
    shadow: "0 4px 10px -8px rgba(32, 37, 45, 0.06)",
    borderOpacity: 0.35,
    tintOpacity: 0.72,
  },
];

function subscribeReducedMotion(callback: () => void) {
  const media = window.matchMedia(REDUCED_MOTION_QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export default function HeroCarousel({
  slides = HERO_CAROUSEL_SLIDES,
  intervalMs = DEFAULT_INTERVAL_MS,
}: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [transition, setTransition] = useState<StackTransition | null>(null);

  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const pointerStartX = useRef<number | null>(null);
  const phaseTimersRef = useRef<number[]>([]);
  const total = slides.length;

  const clearPhaseTimers = useCallback(() => {
    for (const id of phaseTimersRef.current) {
      window.clearTimeout(id);
    }
    phaseTimersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearPhaseTimers();
  }, [clearPhaseTimers]);

  const navigateTo = useCallback(
    (rawIndex: number, explicitDirection?: "next" | "prev") => {
      if (total <= 1 || transition !== null) return;

      const targetIndex = ((rawIndex % total) + total) % total;
      if (targetIndex === activeIndex) return;

      if (reduceMotion) {
        setActiveIndex(targetIndex);
        return;
      }

      const direction =
        explicitDirection ??
        ((targetIndex - activeIndex + total) % total <= total / 2
          ? "next"
          : "prev");

      const movingCardIndex = direction === "next" ? activeIndex : targetIndex;

      setTransition({
        cardIndex: movingCardIndex,
        targetIndex,
        direction,
        phase: "peel",
      });

      const peelTimer = window.setTimeout(() => {
        setActiveIndex(targetIndex);
        setTransition({
          cardIndex: movingCardIndex,
          targetIndex,
          direction,
          phase: "tuck",
        });

        const tuckTimer = window.setTimeout(() => {
          setTransition(null);
        }, TUCK_DURATION_MS);

        phaseTimersRef.current.push(tuckTimer);
      }, PEEL_DURATION_MS);

      phaseTimersRef.current.push(peelTimer);
    },
    [activeIndex, reduceMotion, total, transition]
  );

  useEffect(() => {
    if (reduceMotion || isPaused || total <= 1 || transition !== null) return;

    const timer = window.setTimeout(() => {
      navigateTo(activeIndex + 1, "next");
    }, intervalMs);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isPaused, reduceMotion, total, intervalMs, transition, navigateTo]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const deltaX = e.clientX - pointerStartX.current;
    pointerStartX.current = null;

    if (Math.abs(deltaX) < SWIPE_THRESHOLD_PX) return;
    if (deltaX < 0) {
      navigateTo(activeIndex + 1, "next");
    } else {
      navigateTo(activeIndex - 1, "prev");
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      navigateTo(activeIndex + 1, "next");
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      navigateTo(activeIndex - 1, "prev");
    }
  };

  const highlightedDotIndex = transition
    ? transition.targetIndex
    : activeIndex;

  return (
    <div
      className="mx-auto w-full max-w-[320px] sm:max-w-[350px] md:max-w-[370px] select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
    >
      {/* Physical Stacked Cards Frame */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Personal image gallery"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          pointerStartX.current = null;
        }}
        className="relative aspect-4/5 w-full touch-pan-y focus-visible:outline-2 focus-visible:outline-[#2878E8] focus-visible:outline-offset-6 rounded-2xl"
      >
        {slides.map((slide, idx) => {
          const offset = (idx - activeIndex + total) % total;
          const basePose =
            STACK_POSES[Math.min(offset, STACK_POSES.length - 1)];

          const isMovingCard = transition?.cardIndex === idx;
          let pose = basePose;

          if (isMovingCard && transition.phase === "peel") {
            if (transition.direction === "next") {
              // Top card lifts away diagonally outward before tucking behind
              pose = {
                x: 44,
                y: -20,
                rotate: 7.5,
                scale: 1.03,
                zIndex: 40,
                opacity: 1,
                shadow:
                  "0 24px 44px -12px rgba(32, 37, 45, 0.24), 0 8px 16px -6px rgba(32, 37, 45, 0.12)",
                borderOpacity: 0.85,
                tintOpacity: 0,
              };
            } else {
              // Back card slides out from behind before settling on top
              pose = {
                x: -42,
                y: -16,
                rotate: -7,
                scale: 0.99,
                zIndex: 2,
                opacity: 0.96,
                shadow: "0 16px 32px -12px rgba(32, 37, 45, 0.18)",
                borderOpacity: 0.75,
                tintOpacity: 0.15,
              };
            }
          } else if (
            isMovingCard &&
            transition.phase === "tuck" &&
            transition.direction === "next"
          ) {
            // Tuck smoothly behind the stack
            pose = {
              ...basePose,
              zIndex: 2,
            };
          }

          const isFront = offset === 0 && !(isMovingCard && transition.phase === "peel");

          return (
            <div
              key={slide.id}
              aria-hidden={!isFront}
              className="absolute inset-0 overflow-hidden rounded-2xl bg-[#DCE8FA]"
              style={{
                zIndex: pose.zIndex,
                opacity: pose.opacity,
                transform: `translate3d(${pose.x}px, ${pose.y}px, 0) rotate(${pose.rotate}deg) scale(${pose.scale})`,
                boxShadow: pose.shadow,
                border: `1.25px solid rgba(32, 37, 45, ${pose.borderOpacity})`,
                transition: reduceMotion
                  ? "none"
                  : "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease-out, box-shadow 280ms ease-out, border-color 240ms ease-out",
                willChange: "transform",
              }}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                draggable={false}
                className="h-full w-full object-cover"
              />
              {/* Subtle blue backing wash on non-front cards */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#BFD7FA]"
                style={{
                  opacity: pose.tintOpacity,
                  transition: reduceMotion ? "none" : "opacity 320ms ease-out",
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Controls & Five Dot Indicators */}
      <div className="mt-7 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => navigateTo(activeIndex - 1, "prev")}
          aria-label="Previous image"
          className="px-1.5 py-0.5 text-xs text-[#20252D]/40 transition-colors duration-150 hover:text-[#2878E8] focus-visible:outline-2 focus-visible:outline-[#2878E8] focus-visible:outline-offset-2 rounded-xs cursor-pointer"
        >
          &larr;
        </button>

        <div
          role="tablist"
          aria-label="Select carousel image"
          className="flex items-center gap-2.5"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === highlightedDotIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show image ${idx + 1} of ${total}`}
                onClick={() => navigateTo(idx)}
                className={`h-2 w-2 rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#2878E8] focus-visible:outline-offset-2 cursor-pointer ${
                  isActive
                    ? "bg-[#2878E8] scale-115"
                    : "bg-[#B8C4D4] hover:bg-[#2878E8]/55"
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => navigateTo(activeIndex + 1, "next")}
          aria-label="Next image"
          className="px-1.5 py-0.5 text-xs text-[#20252D]/40 transition-colors duration-150 hover:text-[#2878E8] focus-visible:outline-2 focus-visible:outline-[#2878E8] focus-visible:outline-offset-2 rounded-xs cursor-pointer"
        >
          &rarr;
        </button>
      </div>
    </div>
  );
}
