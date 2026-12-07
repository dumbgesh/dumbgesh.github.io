"use client";

/* eslint-disable @next/next/no-img-element */

export default function AvatarBody() {
  return (
    <div className="relative w-full h-full z-10 select-none" aria-hidden="true">
      <img
        src="/assets/avatar/body-core.png"
        alt=""
        draggable={false}
        className="w-full h-full object-contain block drop-shadow-[0_10px_14px_rgba(0,0,0,0.28)]"
      />
    </div>
  );
}
