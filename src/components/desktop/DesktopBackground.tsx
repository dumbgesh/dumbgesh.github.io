"use client";

import { useState, useRef, useEffect } from "react";

/* eslint-disable @next/next/no-img-element */

export default function DesktopBackground() {
  const [imageMissing, setImageMissing] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      const t = setTimeout(() => setImageMissing(true), 0);
      return () => clearTimeout(t);
    }
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {!imageMissing ? (
        <img
          ref={imgRef}
          src="/assets/bg/background.png"
          alt=""
          draggable={false}
          onError={() => setImageMissing(true)}
          className="w-full h-full object-cover object-bottom block"
        />
      ) : (
        /* Graceful fallback matching classroom chalkboard + wooden floor proportions when background.png is not yet supplied */
        <div className="w-full h-full flex flex-col">
          <div className="flex-1 bg-[#7fb8be] relative flex items-center justify-center p-6 sm:p-12">
            <div className="w-full max-w-4xl h-[74%] bg-[#214b3c] border-[10px] border-[#8b5a2b] shadow-inner flex items-end justify-center pb-3">
              <span className="font-mono text-xs text-white/40">
                Supply chalkboard wallpaper at public/assets/bg/background.png
              </span>
            </div>
          </div>
          <div className="h-[18%] min-h-[96px] bg-[#c48d4e] border-t-4 border-[#8c5d2c]" />
        </div>
      )}
    </div>
  );
}
