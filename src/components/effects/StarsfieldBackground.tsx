"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

// ====== Constants (from Framer Starsfield) ======
const Z_NEAR = 0.12;
const Z_FAR = 0.98;
const OFFSCREEN_MARGIN = 50;

export type StarsfieldDirection = "none" | "left" | "right" | "top" | "bottom";

export interface StarsfieldBackgroundProps {
  starCount?: number;
  speed?: number;
  spread?: number;
  focal?: number;
  twinkle?: number;
  trail?: number;
  starSize?: number;
  bgColor?: string;
  starColor?: string;
  color1?: string;
  color2?: string;
  color3?: string;
  color4?: string;
  fadeInRange?: number;
  reverseFly?: boolean;
  followCursor?: boolean;
  galaxyMode?: boolean;
  direction?: StarsfieldDirection;
  randomColors?: boolean;
  className?: string;
}

interface Star {
  x: number;
  y: number;
  z: number;
  px: number | null;
  py: number | null;
  phase: number;
  twinkle: number;
  size: number;
  cr: number;
  cg: number;
  cb: number;
}

interface ParsedColor {
  r: number;
  g: number;
  b: number;
  a: number;
}

function saturate(t: number): number {
  return t < 0 ? 0 : t > 1 ? 1 : t;
}

function smooth01(t: number): number {
  return t * t * (3 - 2 * t);
}

function parseColor(input: string): ParsedColor {
  const c = (input || "#0D0D0D").trim().toLowerCase();
  if (c[0] === "#") {
    const h = c.slice(1);
    if (h.length === 3 || h.length === 4) {
      const r = parseInt(h[0] + h[0], 16);
      const g = parseInt(h[1] + h[1], 16);
      const b = parseInt(h[2] + h[2], 16);
      const a = h.length === 4 ? parseInt(h[3] + h[3], 16) / 255 : 1;
      return { r, g, b, a };
    }
    if (h.length === 6 || h.length === 8) {
      const r = parseInt(h.slice(0, 2), 16);
      const g = parseInt(h.slice(2, 4), 16);
      const b = parseInt(h.slice(4, 6), 16);
      const a = h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
      return { r, g, b, a };
    }
  }
  const m = c.match(
    /rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+)\s*)?\)/
  );
  if (m) {
    const r = Math.max(0, Math.min(255, Number(m[1])));
    const g = Math.max(0, Math.min(255, Number(m[2])));
    const b = Math.max(0, Math.min(255, Number(m[3])));
    const a =
      m[4] !== undefined ? Math.max(0, Math.min(1, Number(m[4]))) : 1;
    return { r, g, b, a };
  }
  return { r: 13, g: 13, b: 13, a: 1 };
}

function respawnStar(
  s: Star,
  w: number,
  h: number,
  f: number,
  reversed: boolean,
  spread: number,
  starSize: number,
  baseColor: ParsedColor,
  useRandomColor: boolean,
  palette: ParsedColor[]
) {
  const halfW = w * 0.5;
  const halfH = h * 0.5;
  const z = reversed
    ? Z_NEAR + Math.random() * 0.1
    : Z_FAR - Math.random() * 0.1;
  const sx =
    (Math.random() * 2 - 1) * (halfW * spread + OFFSCREEN_MARGIN);
  const sy =
    (Math.random() * 2 - 1) * (halfH * spread + OFFSCREEN_MARGIN);

  s.z = z;
  s.x = (sx * z) / f;
  s.y = (sy * z) / f;
  s.px = null;
  s.py = null;
  s.phase = Math.random() * Math.PI * 2;
  s.twinkle = 0.5 + Math.random() * 1.5;
  s.size = starSize * (0.6 + Math.random() * 0.8);

  if (useRandomColor) {
    const randIndex = Math.floor(Math.random() * 4);
    const c = palette[randIndex] || baseColor;
    s.cr = c.r;
    s.cg = c.g;
    s.cb = c.b;
  } else {
    s.cr = baseColor.r;
    s.cg = baseColor.g;
    s.cb = baseColor.b;
  }
}

export function StarsfieldBackground({
  starCount = 280,
  speed = 0.12,
  spread = 2,
  focal = 0.65,
  twinkle = 0.35,
  trail = 0.32,
  starSize = 0.85,
  bgColor = "#0D0D0D",
  starColor = "#F3EEE6",
  color1 = "#F15A24",
  color2 = "#A83B1B",
  color3 = "#F3EEE6",
  color4 = "#B9B1A6",
  fadeInRange = 0.3,
  reverseFly = false,
  followCursor = true,
  galaxyMode = false,
  direction = "none",
  randomColors = true,
  className,
}: StarsfieldBackgroundProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const [isInView, setIsInView] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  const followTargetRef = useRef({ x: 0, y: 0 });
  const followRef = useRef({ x: 0, y: 0 });

  const effectiveStarCount = isMobile ? Math.min(starCount, 130) : starCount;
  const effectiveSpeed = isMobile ? speed * 0.75 : speed;
  const effectiveFollowCursor = isMobile ? false : followCursor;

  const settingsRef = useRef({
    starCount: effectiveStarCount,
    speed: effectiveSpeed,
    spread,
    focal,
    twinkle,
    trail,
    starSize,
    bgColor,
    starColor,
    color1,
    color2,
    color3,
    color4,
    fadeInRange,
    reverseFly,
    followCursor: effectiveFollowCursor,
    galaxyMode,
    direction,
    randomColors,
  });

  const colorCacheRef = useRef({
    bg: parseColor(bgColor),
    star: parseColor(starColor),
    palette: [
      parseColor(color1),
      parseColor(color2),
      parseColor(color3),
      parseColor(color4),
    ],
  });

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    settingsRef.current = {
      starCount: effectiveStarCount,
      speed: effectiveSpeed,
      spread,
      focal,
      twinkle,
      trail,
      starSize,
      bgColor,
      starColor,
      color1,
      color2,
      color3,
      color4,
      fadeInRange,
      reverseFly,
      followCursor: effectiveFollowCursor,
      galaxyMode,
      direction,
      randomColors,
    };
    colorCacheRef.current = {
      bg: parseColor(bgColor),
      star: parseColor(starColor),
      palette: [
        parseColor(color1),
        parseColor(color2),
        parseColor(color3),
        parseColor(color4),
      ],
    };
  }, [
    effectiveStarCount,
    effectiveSpeed,
    spread,
    focal,
    twinkle,
    trail,
    starSize,
    bgColor,
    starColor,
    color1,
    color2,
    color3,
    color4,
    fadeInRange,
    reverseFly,
    effectiveFollowCursor,
    galaxyMode,
    direction,
    randomColors,
  ]);

  // IntersectionObserver to pause offscreen rendering
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    const w = Math.max(1, parent.clientWidth);
    const h = Math.max(1, parent.clientHeight);
    const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.resetTransform?.();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }, [isMobile]);

  const initStars = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = Math.max(1, canvas.clientWidth);
    const h = Math.max(1, canvas.clientHeight);
    const {
      focal: fSetting,
      spread: spreadSetting,
      starSize: sizeSetting,
      starCount: countSetting,
      randomColors: randSetting,
    } = settingsRef.current;

    const f = Math.min(w, h) * fSetting;
    const baseStarColor = colorCacheRef.current.star;
    const palette = colorCacheRef.current.palette;

    const arr: Star[] = new Array(countSetting).fill(0).map(() => {
      const z = Z_NEAR + Math.random() * (Z_FAR - Z_NEAR);
      const worldW = (w * z) / f;
      const worldH = (h * z) / f;

      let cr = baseStarColor.r;
      let cg = baseStarColor.g;
      let cb = baseStarColor.b;
      if (randSetting) {
        const c = palette[Math.floor(Math.random() * 4)] || baseStarColor;
        cr = c.r;
        cg = c.g;
        cb = c.b;
      }

      return {
        x: (Math.random() - 0.5) * worldW * spreadSetting,
        y: (Math.random() - 0.5) * worldH * spreadSetting,
        z,
        px: null,
        py: null,
        phase: Math.random() * Math.PI * 2,
        twinkle: 0.5 + Math.random() * 1.5,
        size: sizeSetting * (0.6 + Math.random() * 0.8),
        cr,
        cg,
        cb,
      };
    });

    starsRef.current = arr;
  }, []);

  const drawFrame = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      canvas: HTMLCanvasElement,
      now: number,
      dt: number
    ) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const baseCx = w / 2;
      const baseCy = h / 2;

      const {
        speed: sp,
        spread: spr,
        focal: foc,
        twinkle: tw,
        trail: tr,
        starSize: sz,
        fadeInRange: fir,
        reverseFly: rev,
        galaxyMode: gal,
        direction: dir,
        followCursor: fc,
        randomColors: rc,
      } = settingsRef.current;

      const { bg, star, palette } = colorCacheRef.current;

      ctx.globalCompositeOperation = "source-over";
      if (tr > 0.01) {
        const clearA = (1 - Math.min(0.95, Math.max(0, tr))) * bg.a;
        ctx.fillStyle = `rgba(${bg.r},${bg.g},${bg.b},${clearA})`;
        ctx.fillRect(0, 0, w, h);
      } else {
        ctx.clearRect(0, 0, w, h);
      }

      let camX = baseCx;
      let camY = baseCy;
      if (fc) {
        const follow = followRef.current;
        const target = followTargetRef.current;
        const k = dt > 0 ? Math.min(1, dt * 6) : 0;
        follow.x += (target.x - follow.x) * k;
        follow.y += (target.y - follow.y) * k;
        const followAmount = 0.14;
        camX = baseCx - follow.x * w * followAmount;
        camY = baseCy - follow.y * h * followAmount;
      } else {
        followRef.current.x = 0;
        followRef.current.y = 0;
      }

      const f = Math.min(w, h) * foc;
      const speedFactor = dt * sp * 0.7 * (rev ? 1 : -1);
      const twinkleSpeed = now * 0.0015;
      const depthSpan = Z_FAR - Z_NEAR;
      const range = Math.max(0.05, Math.min(fir, depthSpan));
      const invRange = 1 / range;

      const stars = starsRef.current;
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.z += speedFactor;

        if ((!rev && s.z <= Z_NEAR) || (rev && s.z >= Z_FAR)) {
          respawnStar(s, w, h, f, rev, spr, sz, star, rc, palette);
          continue;
        }

        if (gal) {
          const r = Math.sqrt(s.x * s.x + s.y * s.y);
          if (r > 1e-4) {
            const angle = Math.atan2(s.y, s.x);
            const spinDir = rev ? -1 : 1;
            const spinSpeed = Math.max(0.08, sp * 0.8);
            const newAngle = angle + spinDir * spinSpeed * dt;
            s.x = Math.cos(newAngle) * r;
            s.y = Math.sin(newAngle) * r;
          }
        } else if (dir !== "none") {
          const drift = sp * 0.7 * dt;
          if (dir === "left") s.x -= drift;
          else if (dir === "right") s.x += drift;
          else if (dir === "top") s.y -= drift;
          else if (dir === "bottom") s.y += drift;
        }

        const invz = 1 / s.z;
        const x2d = s.x * f * invz + camX;
        const y2d = s.y * f * invz + camY;

        if (
          x2d < -OFFSCREEN_MARGIN ||
          x2d > w + OFFSCREEN_MARGIN ||
          y2d < -OFFSCREEN_MARGIN ||
          y2d > h + OFFSCREEN_MARGIN
        ) {
          respawnStar(s, w, h, f, rev, spr, sz, star, rc, palette);
          continue;
        }

        const twk = Math.max(
          0,
          Math.min(1, 0.65 + tw * 0.35 * Math.sin(s.phase + twinkleSpeed * s.twinkle))
        );
        const tFar = (Z_FAR - s.z) * invRange;
        const tNear = (s.z - Z_NEAR) * invRange;
        const appear = smooth01(saturate(tFar)) * smooth01(saturate(tNear));
        const size = s.size * invz * appear;
        const alpha = Math.min(1, (0.15 + twk * 0.9) * star.a) * appear;

        if (size < 0.1 || alpha < 0.01) continue;

        const sr = rc ? s.cr : star.r;
        const sg = rc ? s.cg : star.g;
        const sb = rc ? s.cb : star.b;

        ctx.fillStyle = `rgba(${sr},${sg},${sb},${alpha})`;
        if (size < 2) {
          ctx.fillRect(x2d, y2d, size, size);
        } else {
          ctx.beginPath();
          ctx.arc(x2d, y2d, size * 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    },
    []
  );

  // Main animation / static fallback loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    resize();
    initStars();

    const onResize = () => {
      resize();
      initStars();
    };
    const resizeObserver = new ResizeObserver(() => {
      resize();
      initStars();
      if (prefersReduced) {
        drawFrame(ctx, canvas, 0, 0);
      }
    });
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    if (prefersReduced) {
      drawFrame(ctx, canvas, 0, 0);
      window.addEventListener("resize", onResize, { passive: true });
      return () => {
        resizeObserver.disconnect();
        window.removeEventListener("resize", onResize);
      };
    }

    if (!isInView) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      return () => resizeObserver.disconnect();
    }

    lastTimeRef.current = performance.now();
    const loop = () => {
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTimeRef.current) / 1000);
      lastTimeRef.current = now;
      drawFrame(ctx, canvas, now, dt);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      resizeObserver.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [initStars, resize, drawFrame, isInView, prefersReduced]);

  // Pointer tracking on window (desktop only) so pointer-events-none doesn't block cursor parallax
  useEffect(() => {
    if (!effectiveFollowCursor || prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (event.clientX - rect.left) / rect.width;
      const ny = (event.clientY - rect.top) / rect.height;
      followTargetRef.current.x = (nx - 0.5) * 2;
      followTargetRef.current.y = (ny - 0.5) * 2;
    };

    const handlePointerLeave = () => {
      followTargetRef.current.x = 0;
      followTargetRef.current.y = 0;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, [effectiveFollowCursor, prefersReduced]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none relative h-full w-full overflow-hidden ${className ?? ""}`}
      style={{ background: bgColor }}
    >
      <canvas ref={canvasRef} />
    </div>
  );
}

export default StarsfieldBackground;
