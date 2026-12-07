import type { ChalkIconKey } from "@/types/filesystem";

interface ChalkIconProps {
  icon: ChalkIconKey;
  className?: string;
  variant?: "chalkboard" | "light";
}

/**
 * Hand-drawn chalk-style SVG illustrations.
 * On the chalkboard (`variant="chalkboard"`), strokes use chalk white/pastel fills
 * with a subtle displacement filter for a hand-drawn chalk texture.
 */
export function ChalkIcon({
  icon,
  className = "w-12 h-12",
  variant = "chalkboard",
}: ChalkIconProps) {
  const outline = variant === "chalkboard" ? "#F8FAFC" : "#1E293B";
  const yellow = variant === "chalkboard" ? "#FDE047" : "#F59E0B";
  const blue = variant === "chalkboard" ? "#7DD3FC" : "#0284C7";
  const pink = variant === "chalkboard" ? "#F9A8D4" : "#EC4899";
  const orange = variant === "chalkboard" ? "#FB923C" : "#EA580C";
  const mint = variant === "chalkboard" ? "#86EFAC" : "#16A34A";

  const filterAttr =
    variant === "chalkboard" ? "url(#chalk-rough-stroke)" : undefined;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <filter id="chalk-rough-stroke" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.18"
            numOctaves="2"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="1.5"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>

      <g
        filter={filterAttr}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {icon === "about-me" && (
          <>
            {/* Notebook cover in sunshine yellow + pink bookmark */}
            <path
              d="M15 11 C25 10, 41 11, 49 12 C50 26, 49 41, 48 53 C36 54, 24 53, 15 52 C14 39, 15 24, 15 11 Z"
              fill={yellow}
              fillOpacity={variant === "chalkboard" ? 0.25 : 0.35}
              stroke={yellow}
              strokeWidth="2.6"
            />
            <path
              d="M20 11 L20 52"
              stroke={outline}
              strokeWidth="2"
            />
            {/* Smiling portrait sketch inside */}
            <circle
              cx="35"
              cy="26"
              r="6"
              fill={pink}
              fillOpacity={0.28}
              stroke={outline}
              strokeWidth="2.2"
            />
            <path
              d="M26 42 C28 36, 42 36, 44 42"
              stroke={mint}
              strokeWidth="2.4"
            />
            <path d="M41 11 L41 19 L44 16 L47 19 L47 11" stroke={pink} strokeWidth="2" />
          </>
        )}

        {(icon === "projects" || icon === "folder" || icon === "home") && (
          <>
            {/* Sunshine yellow hand-drawn folder with sky blue tab accent */}
            <path
              d="M9 19 C9 16, 11 14, 15 14 L25 14 L29 19 L53 19 C55 19, 56 21, 56 23 L54 49 C54 51, 52 52, 49 52 L13 52 C10 52, 9 50, 9 47 Z"
              fill={yellow}
              fillOpacity={variant === "chalkboard" ? 0.24 : 0.4}
              stroke={yellow}
              strokeWidth="2.6"
            />
            <path
              d="M10 25 C24 24, 41 25, 55 24"
              stroke={outline}
              strokeWidth="2"
            />
            <path
              d="M18 35 L33 35 M18 42 L28 42"
              stroke={blue}
              strokeWidth="2.3"
            />
            <circle cx="45" cy="39" r="3.5" stroke={pink} strokeWidth="2" />
          </>
        )}

        {icon === "experiments" && (
          <>
            {/* Mint green & pink chalk flask */}
            <path
              d="M26 12 L38 12 M28 12 L28 24 L15 47 C13 50, 15 53, 19 53 L45 53 C49 53, 51 50, 49 47 L36 24 L36 12"
              stroke={outline}
              strokeWidth="2.5"
              fill={mint}
              fillOpacity={0.18}
            />
            <path
              d="M20 40 C26 38, 37 42, 44 39 L48 48 C48 50, 47 51, 44 51 L20 51 C17 51, 16 50, 17 48 Z"
              fill={mint}
              fillOpacity={0.35}
              stroke={mint}
              strokeWidth="2"
            />
            <circle cx="29" cy="32" r="2.2" fill={pink} stroke={pink} strokeWidth="1.5" />
            <circle cx="36" cy="28" r="1.8" fill={yellow} stroke={yellow} strokeWidth="1.5" />
          </>
        )}

        {icon === "game-center" && (
          <>
            {/* Orange & yellow retro classroom game controller */}
            <path
              d="M14 27 C12 22, 18 19, 24 21 L40 21 C46 19, 52 22, 50 27 L53 43 C54 48, 48 51, 44 47 L39 41 L25 41 L20 47 C16 51, 10 48, 11 43 Z"
              fill={orange}
              fillOpacity={0.25}
              stroke={orange}
              strokeWidth="2.6"
            />
            {/* D-pad */}
            <path d="M21 27 L21 35 M17 31 L25 31" stroke={outline} strokeWidth="2.4" />
            {/* Action buttons */}
            <circle cx="41" cy="29" r="2.2" fill={yellow} stroke={yellow} strokeWidth="1.5" />
            <circle cx="46" cy="33" r="2.2" fill={pink} stroke={pink} strokeWidth="1.5" />
          </>
        )}

        {icon === "connect" && (
          <>
            {/* Pink & sky blue speech / paper plane */}
            <path
              d="M10 31 L52 14 L42 50 L29 38 Z"
              fill={pink}
              fillOpacity={0.24}
              stroke={pink}
              strokeWidth="2.5"
            />
            <path d="M52 14 L29 38 L29 49 L35 43" stroke={blue} strokeWidth="2.2" />
            <circle cx="14" cy="18" r="2" fill={yellow} />
          </>
        )}

        {icon === "terminal" && (
          <>
            {/* Sky blue & mint chalk terminal window */}
            <rect
              x="10"
              y="14"
              width="44"
              height="36"
              rx="4"
              fill={blue}
              fillOpacity={0.18}
              stroke={blue}
              strokeWidth="2.6"
            />
            <path d="M10 23 L54 23" stroke={outline} strokeWidth="2" />
            <path d="M18 32 L25 37 L18 42" stroke={mint} strokeWidth="2.6" />
            <path d="M29 42 L41 42" stroke={yellow} strokeWidth="2.6" />
          </>
        )}

        {icon === "recycle-bin" && (
          <>
            {/* Classroom wastebasket */}
            <path d="M22 15 L42 15 L40 11 L24 11 Z" stroke={outline} strokeWidth="2.2" />
            <path d="M16 17 L48 17" stroke={mint} strokeWidth="2.6" />
            <path
              d="M19 18 L22 51 L42 51 L45 18"
              fill={outline}
              fillOpacity={0.12}
              stroke={outline}
              strokeWidth="2.4"
            />
            <path d="M27 25 L28 45 M32 25 L32 45 M37 25 L36 45" stroke={blue} strokeWidth="2" />
          </>
        )}

        {icon === "document" && (
          <>
            <path
              d="M16 10 L38 10 L48 20 L48 53 L16 53 Z"
              fill={outline}
              fillOpacity={0.14}
              stroke={outline}
              strokeWidth="2.4"
            />
            <path d="M38 10 L38 20 L48 20" stroke={yellow} strokeWidth="2.2" />
            <path d="M23 28 L41 28 M23 35 L41 35 M23 42 L34 42" stroke={blue} strokeWidth="2.2" />
          </>
        )}

        {icon === "project" && (
          <>
            <rect
              x="12"
              y="14"
              width="40"
              height="36"
              rx="5"
              fill={blue}
              fillOpacity={0.2}
              stroke={blue}
              strokeWidth="2.4"
            />
            <path d="M21 28 L29 28 L33 23 L43 23" stroke={yellow} strokeWidth="2.3" />
            <circle cx="24" cy="39" r="3" stroke={pink} strokeWidth="2.2" />
            <path d="M32 39 L43 39" stroke={mint} strokeWidth="2.4" />
          </>
        )}

        {icon === "image" && (
          <>
            <rect
              x="11"
              y="14"
              width="42"
              height="36"
              rx="3"
              fill={pink}
              fillOpacity={0.16}
              stroke={outline}
              strokeWidth="2.4"
            />
            <circle cx="23" cy="25" r="3.5" fill={yellow} />
            <path d="M13 44 L25 32 L34 40 L41 34 L51 44" stroke={mint} strokeWidth="2.4" />
          </>
        )}
      </g>
    </svg>
  );
}
