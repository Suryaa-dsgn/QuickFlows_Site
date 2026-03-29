"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as Color from "color-bits";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Convert any CSS color → "rgba(r, g, b," prefix for canvas */
const getRGBA = (cssColor: string, fallback = "rgba(180, 180, 180,"): string => {
  if (typeof window === "undefined") return fallback;
  if (!cssColor) return fallback;
  try {
    if (cssColor.startsWith("var(")) {
      const el = document.createElement("div");
      el.style.color = cssColor;
      document.body.appendChild(el);
      const computed = window.getComputedStyle(el).color;
      document.body.removeChild(el);
      return Color.formatRGBA(Color.parse(computed));
    }
    return Color.formatRGBA(Color.parse(cssColor));
  } catch {
    return fallback;
  }
};

const colorWithOpacity = (color: string, opacity: number): string => {
  if (!color.startsWith("rgb")) return color;
  return Color.formatRGBA(Color.alpha(Color.parse(color), opacity));
};

interface FlickeringGridTextProps extends React.HTMLAttributes<HTMLDivElement> {
  squareSize?: number;
  gridGap?: number;
  flickerChance?: number;
  color?: string;
  width?: number;
  height?: number;
  className?: string;
  maxOpacity?: number;
  /** Large text rendered as a pixel-opacity mask across the grid */
  text?: string;
  fontSize?: number;
  fontWeight?: number | string;
}

export const FlickeringGridText: React.FC<FlickeringGridTextProps> = ({
  squareSize = 3,
  gridGap = 3,
  flickerChance = 0.2,
  color = "#6B7280",
  width,
  height,
  className,
  maxOpacity = 0.15,
  text = "",
  fontSize = 140,
  fontWeight = 600,
  ...props
}) => {
  const canvasRef    = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });

  const memoizedColor = useMemo(() => getRGBA(color), [color]);

  /* ── Draw grid with text mask ── */
  const drawGrid = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      w: number,
      h: number,
      cols: number,
      rows: number,
      squares: Float32Array,
      dpr: number,
    ) => {
      ctx.clearRect(0, 0, w, h);

      // Build text mask on an off-screen canvas
      const maskCanvas = document.createElement("canvas");
      maskCanvas.width  = w;
      maskCanvas.height = h;
      const mCtx = maskCanvas.getContext("2d", { willReadFrequently: true });
      if (!mCtx) return;

      if (text) {
        mCtx.save();
        mCtx.scale(dpr, dpr);
        mCtx.fillStyle = "white";
        mCtx.font = `${fontWeight} ${fontSize}px "Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
        mCtx.textAlign    = "center";
        mCtx.textBaseline = "middle";
        mCtx.fillText(text, w / (2 * dpr), h / (2 * dpr));
        mCtx.restore();
      }

      // Paint squares — text area gets boosted opacity
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x  = i * (squareSize + gridGap) * dpr;
          const y  = j * (squareSize + gridGap) * dpr;
          const sw = squareSize * dpr;
          const sh = squareSize * dpr;

          const maskData = mCtx.getImageData(x, y, sw, sh).data;
          const hasText  = maskData.some((v, idx) => idx % 4 === 0 && v > 0);

          const opacity      = squares[i * rows + j];
          const finalOpacity = hasText ? Math.min(1, opacity * 3 + 0.4) : opacity;

          ctx.fillStyle = colorWithOpacity(memoizedColor, finalOpacity);
          ctx.fillRect(x, y, sw, sh);
        }
      }
    },
    [memoizedColor, squareSize, gridGap, text, fontSize, fontWeight],
  );

  const setupCanvas = useCallback(
    (canvas: HTMLCanvasElement, w: number, h: number) => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width  = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width  = `${w}px`;
      canvas.style.height = `${h}px`;
      const cols = Math.ceil(w / (squareSize + gridGap));
      const rows = Math.ceil(h / (squareSize + gridGap));
      const squares = new Float32Array(cols * rows);
      for (let i = 0; i < squares.length; i++) squares[i] = Math.random() * maxOpacity;
      return { cols, rows, squares, dpr };
    },
    [squareSize, gridGap, maxOpacity],
  );

  const updateSquares = useCallback(
    (squares: Float32Array, dt: number) => {
      for (let i = 0; i < squares.length; i++) {
        if (Math.random() < flickerChance * dt) squares[i] = Math.random() * maxOpacity;
      }
    },
    [flickerChance, maxOpacity],
  );

  useEffect(() => {
    const canvas    = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx)  return;

    let rafId: number;
    let gp: ReturnType<typeof setupCanvas>;

    const resize = () => {
      const nw = width  || container.clientWidth;
      const nh = height || container.clientHeight;
      setCanvasSize({ width: nw, height: nh });
      gp = setupCanvas(canvas, nw, nh);
    };
    resize();

    let last = 0;
    const animate = (now: number) => {
      if (!isInView) return;
      const dt = (now - last) / 1000;
      last = now;
      updateSquares(gp.squares, dt);
      drawGrid(ctx, canvas.width, canvas.height, gp.cols, gp.rows, gp.squares, gp.dpr);
      rafId = requestAnimationFrame(animate);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const io = new IntersectionObserver(([e]) => setIsInView(e.isIntersecting), { threshold: 0 });
    io.observe(canvas);

    if (isInView) rafId = requestAnimationFrame(animate);

    return () => { cancelAnimationFrame(rafId); ro.disconnect(); io.disconnect(); };
  }, [setupCanvas, updateSquares, drawGrid, width, height, isInView]);

  return (
    <div ref={containerRef} className={cn("h-full w-full", className)} {...props}>
      <canvas
        ref={canvasRef}
        className="pointer-events-none"
        style={{ width: canvasSize.width, height: canvasSize.height }}
      />
    </div>
  );
};
