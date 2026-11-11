import { useEffect, useRef } from "react";
import { waveOpacity, wavePhase } from "./dot-wave-motion";

const DEFAULT_COLORS: [string, string] = ["#e7e7e7", "#1B1B1B"];

/**
 * Native canvas dot-grid wave — replaces the external aidesigner runtime.
 * Renders a grid of dots whose size/brightness follows a travelling sine wave.
 */
export function DotGridWave({
  colors = DEFAULT_COLORS,
  spacing = 26,
  dotSize = 1.8,
  waveScale = 1.76,
  falloff = 1.2,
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
    const container = canvas.parentElement;
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, strength: 0, targetStrength: 0 };
    const rgb = colors.map((color) => {
      const value = parseInt(color.replace("#", ""), 16);
      return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
    });
    let elapsed = 0;
    let lastTime: number | undefined;

    const move = (event: PointerEvent) => {
      if (reduced || event.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      pointer.targetX = event.clientX - rect.left;
      pointer.targetY = event.clientY - rect.top;
      if (pointer.targetStrength === 0 && pointer.strength < 0.01) {
        pointer.x = pointer.targetX;
        pointer.y = pointer.targetY;
      }
      pointer.targetStrength = 1;
    };
    const leave = () => { pointer.targetStrength = 0; };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw(0);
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
          const mouseDistance = Math.hypot(x - pointer.x, y - pointer.y);
          const influence = Math.exp(-(mouseDistance * mouseDistance) / (2 * 150 * 150)) * pointer.strength;
          const wave = Math.sin(dist * 0.012 * waveScale - wavePhase(t) + influence * 1.5);
          const fade = Math.pow(1 - Math.min(dist / maxDist, 1), 1 / Math.max(falloff, 0.01));
          const energy = Math.max(0, wave * 0.5 + 0.5) * fade;

          const r = Math.max(0.8, dotSize * (0.55 + energy * 1.25));
          ctx.globalAlpha = waveOpacity(energy);
          // Continuous color blending avoids flickering as each crest passes.
          const blend = Math.min(1, Math.max(0, (energy - 0.35) / 0.4));
          const channels = rgb[1].map((channel, index) => Math.round(channel + (rgb[0][index] - channel) * blend));
          ctx.fillStyle = `rgb(${channels.join(",")})`;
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
    container?.addEventListener("pointermove", move, { passive: true });
    container?.addEventListener("pointerleave", leave);

    if (reduced) {
      draw(0);
    } else {
      const loop = (t: number) => {
        const delta = lastTime === undefined ? 0 : Math.min(t - lastTime, 64);
        lastTime = t;
        elapsed += delta;
        const smoothing = 1 - Math.exp(-delta / 160);
        pointer.x += (pointer.targetX - pointer.x) * smoothing;
        pointer.y += (pointer.targetY - pointer.y) * smoothing;
        pointer.strength += (pointer.targetStrength - pointer.strength) * smoothing;
        draw(elapsed);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      container?.removeEventListener("pointermove", move);
      container?.removeEventListener("pointerleave", leave);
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
