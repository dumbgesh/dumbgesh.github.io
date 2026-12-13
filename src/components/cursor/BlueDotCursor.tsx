"use client";

import { useEffect, useRef } from "react";

const CLICKABLE_SELECTOR =
  "a, button, [role='button'], input, textarea, select, label[for]";

const MAX_PARTICLES = 42;
const SPAWN_MIN_DISTANCE_PX = 6;

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  age: number;
  life: number;
  wavePhase: number;
  waveFreq: number;
  waveAmp: number;
  color: string;
}

const PARTICLE_COLORS = [
  "40, 120, 232", // #2878E8
  "74, 144, 240", // lighter electric blue
  "122, 177, 248", // soft sky blue
];

export default function BlueDotCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const dot = dotRef.current;
    const canvas = canvasRef.current;
    if (!dot || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    const reduceMotionMedia = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let reduceMotion = reduceMotionMedia.matches;

    let viewportW = window.innerWidth;
    let viewportH = window.innerHeight;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      viewportW = window.innerWidth;
      viewportH = window.innerHeight;
      canvas.width = Math.floor(viewportW * dpr);
      canvas.height = Math.floor(viewportH * dpr);
      canvas.style.width = `${viewportW}px`;
      canvas.style.height = `${viewportH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let velX = 0;
    let velY = 0;

    let lastSpawnX = -100;
    let lastSpawnY = -100;
    let prevPointerX = -100;
    let prevPointerY = -100;
    let prevPointerTime = performance.now();

    let targetScale = 1;
    let currentScale = 1;
    let scaleVel = 0;

    let isHoveringClickable = false;
    let isPressed = false;
    let visible = false;
    let rafId = 0;
    let lastTime = performance.now();

    const particles: Particle[] = [];

    const updateTargetScale = () => {
      if (isPressed) {
        targetScale = isHoveringClickable ? 1.1 : 0.78;
      } else if (isHoveringClickable) {
        targetScale = 1.45;
      } else {
        targetScale = 1;
      }

      dot.style.boxShadow =
        isHoveringClickable || isPressed
          ? "0 0 12px rgba(40, 120, 232, 0.32)"
          : "none";
    };

    const spawnParticle = (
      x: number,
      y: number,
      moveDx: number,
      moveDy: number,
      speedNorm: number
    ) => {
      if (particles.length >= MAX_PARTICLES) {
        particles.shift();
      }

      const len = Math.hypot(moveDx, moveDy) || 1;
      const dirX = moveDx / len;
      const dirY = moveDy / len;
      // Perpendicular vector for subtle wave-like spread
      const perpX = -dirY;
      const perpY = dirX;

      const isSoftCircle = Math.random() < 0.24;
      const spread = (2.5 + speedNorm * 9) * (Math.random() - 0.5);
      const driftAlong = (0.08 + speedNorm * 0.14) * len;
      const perpDrift = (Math.random() - 0.5) * (16 + speedNorm * 26);

      particles.push({
        x: x + perpX * spread - dirX * (2 + Math.random() * 3),
        y: y + perpY * spread - dirY * (2 + Math.random() * 3),
        vx: dirX * driftAlong + perpX * perpDrift,
        vy: dirY * driftAlong + perpY * perpDrift,
        radius: isSoftCircle
          ? 4.2 + Math.random() * 2.8
          : 1.3 + Math.random() * 2.0,
        baseAlpha: isSoftCircle
          ? 0.09 + Math.random() * 0.09
          : 0.24 + Math.random() * 0.26,
        age: 0,
        life: isSoftCircle
          ? 0.48 + Math.random() * 0.22
          : 0.38 + Math.random() * 0.24,
        wavePhase: Math.random() * Math.PI * 2,
        waveFreq: 7 + Math.random() * 5,
        waveAmp: 8 + Math.random() * 14,
        color:
          PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
      });
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      targetX = e.clientX;
      targetY = e.clientY;

      if (!visible) {
        visible = true;
        currentX = targetX;
        currentY = targetY;
        lastSpawnX = targetX;
        lastSpawnY = targetY;
        prevPointerX = targetX;
        prevPointerY = targetY;
        prevPointerTime = now;
        dot.style.opacity = "1";
      }

      const dtMs = Math.max(1, now - prevPointerTime);
      const moveDx = targetX - prevPointerX;
      const moveDy = targetY - prevPointerY;
      const moveDist = Math.hypot(moveDx, moveDy);
      const speedPxPerMs = moveDist / dtMs;
      const speedNorm = Math.min(1, speedPxPerMs / 2.2);

      if (!reduceMotion) {
        const spawnDist = Math.hypot(
          targetX - lastSpawnX,
          targetY - lastSpawnY
        );
        if (spawnDist >= SPAWN_MIN_DISTANCE_PX) {
          const count = speedNorm > 0.55 ? 2 : 1;
          for (let i = 0; i < count; i++) {
            spawnParticle(
              targetX,
              targetY,
              moveDx,
              moveDy,
              speedNorm
            );
          }
          lastSpawnX = targetX;
          lastSpawnY = targetY;
        }
      }

      prevPointerX = targetX;
      prevPointerY = targetY;
      prevPointerTime = now;

      const target = e.target as HTMLElement | null;
      const nextHover = Boolean(target?.closest(CLICKABLE_SELECTOR));
      if (nextHover !== isHoveringClickable) {
        isHoveringClickable = nextHover;
        updateTargetScale();
      }
    };

    const onPointerDown = () => {
      isPressed = true;
      updateTargetScale();
    };

    const onPointerUp = () => {
      isPressed = false;
      updateTargetScale();
    };

    const onPointerLeave = () => {
      visible = false;
      isPressed = false;
      isHoveringClickable = false;
      dot.style.opacity = "0";
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
      if (reduceMotion) {
        particles.length = 0;
        ctx.clearRect(0, 0, viewportW, viewportH);
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - lastTime) / 1000);
      lastTime = now;

      if (visible) {
        if (reduceMotion) {
          currentX = targetX;
          currentY = targetY;
          currentScale = targetScale;
          velX = 0;
          velY = 0;
          scaleVel = 0;
        } else {
          const stiffness = 260;
          const damping = 22;

          const forceX = (targetX - currentX) * stiffness;
          const forceY = (targetY - currentY) * stiffness;

          velX = (velX + forceX * dt) * Math.exp(-damping * dt);
          velY = (velY + forceY * dt) * Math.exp(-damping * dt);

          currentX += velX * dt;
          currentY += velY * dt;

          const scaleForce = (targetScale - currentScale) * 320;
          scaleVel = (scaleVel + scaleForce * dt) * Math.exp(-24 * dt);
          currentScale += scaleVel * dt;
        }

        dot.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${currentScale.toFixed(4)})`;
      }

      if (!reduceMotion && particles.length > 0) {
        ctx.clearRect(0, 0, viewportW, viewportH);

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.age += dt;
          if (p.age >= p.life) {
            particles.splice(i, 1);
            continue;
          }

          const progress = p.age / p.life;
          const fade = (1 - progress) * (1 - progress);
          const wave = Math.sin(p.wavePhase + p.age * p.waveFreq) * p.waveAmp;

          // Gentle velocity decay + subtle wave curve
          p.vx *= Math.exp(-3.2 * dt);
          p.vy *= Math.exp(-3.2 * dt);
          p.x += (p.vx + wave * 0.35) * dt;
          p.y += (p.vy + Math.cos(p.wavePhase + p.age * p.waveFreq) * p.waveAmp * 0.35) * dt;

          const r = p.radius * (0.45 + 0.55 * (1 - progress));
          const alpha = p.baseAlpha * fade;

          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.color}, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      } else if (particles.length === 0) {
        ctx.clearRect(0, 0, viewportW, viewportH);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("resize", resizeCanvas, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    reduceMotionMedia.addEventListener("change", onMotionChange);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onPointerLeave);
      reduceMotionMedia.removeEventListener("change", onMotionChange);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-9998"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-9999 h-[9px] w-[9px] rounded-full bg-[#2878E8] opacity-0 transition-[opacity,box-shadow] duration-150 ease-out"
        style={{ willChange: "transform" }}
      />
    </>
  );
}
