import { useEffect, useRef } from "react";

/**
 * Native canvas dot-grid wave — replaces the external aidesigner runtime.
 * Renders a grid of dots whose size/brightness follows a travelling sine wave.
 */
export function DotGridWave({
  colors = ["#e7e7e7", "#7c7c7c"],
  spacing = 26,
  dotSize = 2.2,
  waveScale = 1.76,
  falloff = 0.81,
  className = "",
}: {
  colors?: [string, string];
  spacing?: number;
  dotSize?: number;
  waveScale?: number;
  falloff?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.45;
      const maxDist = Math.hypot(cx, cy) || 1;

      for (let x = spacing / 2; x < width; x += spacing) {
        for (let y = spacing / 2; y < height; y += spacing) {
          const dx = x - cx;
          const dy = y - cy;
          const dist = Math.hypot(dx, dy);
          const wave = Math.sin(dist * 0.012 * waveScale - t * 0.0012);
          const fade = Math.pow(1 - Math.min(dist / maxDist, 1), 1 / Math.max(falloff, 0.01));
          const energy = Math.max(0, wave * 0.5 + 0.5) * fade;

          const r = Math.max(0.4, dotSize * (0.35 + energy * 1.15));
          const alpha = 0.12 + energy * 0.75;
          ctx.globalAlpha = alpha;
          ctx.fillStyle = energy > 0.55 ? colors[0] : colors[1];
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    if (reduced) {
      draw(0);
    } else {
      const loop = (t: number) => {
        draw(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [colors, spacing, dotSize, waveScale, falloff]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 -z-10 h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
