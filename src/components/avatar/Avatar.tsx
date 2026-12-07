"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import AvatarHead from "./AvatarHead";
import AvatarBody from "./AvatarBody";
import AvatarArm, { type AvatarMood } from "./AvatarArm";
import "./avatar.css";

interface AvatarProps {
  externalMood?: AvatarMood;
  onInteract?: () => void;
}

export default function Avatar({ externalMood, onInteract }: AvatarProps) {
  const [mood, setMood] = useState<AvatarMood>("welcome");
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchOpen, setIsTouchOpen] = useState(false);
  const lastPointerTypeRef = useRef<string>("mouse");
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Brief welcoming gesture on initial load
  useEffect(() => {
    const timer = setTimeout(() => {
      setMood((curr) => (curr === "welcome" ? "idle" : curr));
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const triggerClickReaction = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setMood("clicked");
    onInteract?.();

    if (lastPointerTypeRef.current === "touch") {
      setIsTouchOpen((prev) => !prev);
    }

    timeoutRef.current = setTimeout(() => {
      setMood("idle");
    }, 1100);
  }, [onInteract]);

  const effectiveMood: AvatarMood =
    externalMood ??
    (mood === "clicked" || mood === "welcome"
      ? mood
      : isHovered
        ? "hover"
        : "idle");

  const showBubble = isHovered || isTouchOpen;

  return (
    <button
      type="button"
      onPointerDown={(e) => {
        lastPointerTypeRef.current = e.pointerType;
      }}
      onClick={triggerClickReaction}
      onPointerEnter={(e) => {
        if (e.pointerType !== "touch") {
          setIsHovered(true);
        }
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "touch") {
          setIsHovered(false);
        }
      }}
      aria-label="Durgesh desktop companion — click to interact"
      className="group relative block focus-visible:outline-2 focus-visible:outline-amber-400 focus-visible:outline-offset-4 cursor-pointer bg-transparent border-0 p-0 select-none"
      style={{
        width: "clamp(108px, 15.5vw, 210px)",
        aspectRatio: "514 / 1030",
      }}
    >
      {/* Compact Comic Speech Bubble */}
      <div
        role="status"
        aria-live="polite"
        aria-hidden={!showBubble}
        className={`pointer-events-none absolute right-[86%] top-[6%] z-30 origin-bottom-right transition-all duration-200 ease-out ${
          showBubble
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-90 translate-y-1"
        }`}
      >
        <div className="relative whitespace-nowrap rounded-[13px_15px_12px_14px] bg-[#FEF7D6] border-[1.5px] border-slate-900 px-3 py-1.5 shadow-[2px_2px_0_rgba(15,23,42,0.85)]">
          <span className="font-hand text-[14px] sm:text-[15px] leading-none text-slate-900 tracking-wide">
            Hey! I&apos;m Durgesh :)
          </span>
          {/* Hand-drawn style speech pointer toward avatar */}
          <svg
            width="12"
            height="10"
            viewBox="0 0 12 10"
            fill="none"
            className="absolute -right-[9px] top-1/2 -translate-y-1/2"
            aria-hidden="true"
          >
            <path
              d="M0 1.5 L10 5 L0 8.5 Z"
              fill="#FEF7D6"
            />
            <path
              d="M0 1.5 L10 5 L0 8.5"
              stroke="#0f172a"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
      {/* Ground Contact Shadow */}
      <div
        className="pointer-events-none absolute -bottom-[1.5%] left-1/2 -translate-x-1/2 w-[78%] h-[4.5%] rounded-full bg-black/35 blur-[4px]"
        aria-hidden="true"
      />

      {/* Stable Photographic Head & Hair Layer */}
      <AvatarHead />

      {/* Independent Animated Body & Limbs Wrapper */}
      <div
        className={`relative w-full h-full ${
          effectiveMood === "clicked"
            ? "avatar-click-hop"
            : "avatar-body-idle"
        }`}
      >
        <AvatarBody />
        <AvatarArm side="left" mood={effectiveMood} />
        <AvatarArm side="right" mood={effectiveMood} />
      </div>
    </button>
  );
}
