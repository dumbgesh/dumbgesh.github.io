"use client";

/* eslint-disable @next/next/no-img-element */

export type AvatarMood = "idle" | "welcome" | "hover" | "clicked";

interface AvatarArmProps {
  side: "left" | "right";
  mood: AvatarMood;
}

export default function AvatarArm({ side, mood }: AvatarArmProps) {
  const isLeft = side === "left";

  const armStateClass = isLeft
    ? mood === "welcome" || mood === "clicked"
      ? "avatar-arm-left--wave"
      : mood === "hover"
        ? "avatar-arm-left--hover"
        : "avatar-arm-left--idle"
    : mood === "clicked"
      ? "avatar-arm-right--gesture"
      : mood === "hover"
        ? "avatar-arm-right--hover"
        : "avatar-arm-right--idle";

  const handStateClass = isLeft
    ? mood === "welcome" || mood === "clicked"
      ? "avatar-hand-left--wave"
      : ""
    : mood === "clicked" || mood === "hover"
      ? "avatar-hand-right--gesture"
      : "";

  return (
    <div
      className={`pointer-events-none absolute inset-0 z-20 select-none ${
        isLeft ? "avatar-arm-left" : "avatar-arm-right"
      } ${armStateClass}`}
      aria-hidden="true"
    >
      {/* Upper Arm & Sleeve */}
      <img
        src={isLeft ? "/assets/avatar/arm-left.png" : "/assets/avatar/arm-right.png"}
        alt=""
        draggable={false}
        className="absolute inset-0 w-full h-full object-contain block"
      />

      {/* Nested Hand Layer (follows parent arm rotation + independent wrist motion) */}
      <div
        className={`absolute inset-0 ${
          isLeft ? "avatar-hand-left" : "avatar-hand-right"
        } ${handStateClass}`}
      >
        <img
          src={isLeft ? "/assets/avatar/hand-left.png" : "/assets/avatar/hand-right.png"}
          alt=""
          draggable={false}
          className="absolute inset-0 w-full h-full object-contain block"
        />
      </div>
    </div>
  );
}
