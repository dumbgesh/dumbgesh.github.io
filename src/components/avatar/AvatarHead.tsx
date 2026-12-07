"use client";

/* eslint-disable @next/next/no-img-element */

export default function AvatarHead() {
  return (
    <div
      className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-[25.5%] w-[50%] z-30 select-none"
      aria-hidden="true"
    >
      <img
        src="/assets/avatar/head.png"
        alt="Durgesh wearing sunglasses"
        draggable={false}
        className="w-full h-auto block drop-shadow-[0_4px_8px_rgba(0,0,0,0.22)]"
      />
    </div>
  );
}
