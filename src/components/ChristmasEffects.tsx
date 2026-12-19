"use client";

import React, { useEffect, useRef, useState } from "react";
import { Snowflake } from "lucide-react";

interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  phase: number;
  alpha: number;
}

const BULBS = Array.from({ length: 28 }, (_, i) => {
  const colors = [
    "bg-rose-500 shadow-rose-500/70",
    "bg-emerald-400 shadow-emerald-400/70",
    "bg-amber-400 shadow-amber-400/70",
    "bg-sky-400 shadow-sky-400/70",
  ];
  return { id: i, cls: colors[i % colors.length], delay: `${(i % 4) * 0.45}s` };
});

export default function ChristmasEffects() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("treemc_xmas");
      if (saved === "off") setEnabled(false);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = window.innerWidth;
    let h = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const count = w < 640 ? 34 : 68;
    const flakes: Flake[] = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.4 + Math.random() * 2.6,
      vy: 0.45 + Math.random() * 0.95,
      vx: -0.25 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.35 + Math.random() * 0.55,
    }));

    let tick = 0;
    const draw = () => {
      if (!document.hidden) {
        tick += 0.015;
        ctx.clearRect(0, 0, w, h);
        const isDark = document.documentElement.classList.contains("dark");

        for (const f of flakes) {
          f.y += f.vy;
          f.x += f.vx + Math.sin(tick + f.phase) * 0.32;
          if (f.y > h + 8) {
            f.y = -8;
            f.x = Math.random() * w;
          }
          if (f.x > w + 8) f.x = -8;
          if (f.x < -8) f.x = w + 8;

          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = isDark
            ? `rgba(255, 255, 255, ${f.alpha})`
            : `rgba(96, 165, 250, ${f.alpha * 0.72})`;
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [enabled]);

  const toggle = () => {
    const next = !enabled;
    setEnabled(next);
    try {
      localStorage.setItem("treemc_xmas", next ? "on" : "off");
    } catch {
      // ignore
    }
  };

  return (
    <>
      {enabled && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 top-0 z-[60] flex h-3 items-start justify-between overflow-hidden px-3"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-slate-500/20" />
            {BULBS.map((b, idx) => (
              <span
                key={b.id}
                style={{ animationDelay: b.delay }}
                className={`h-2 w-2 rounded-full shadow-[0_0_8px_1px] animate-pulse ${b.cls} ${
                  idx % 2 === 1 ? "hidden sm:inline-block" : "inline-block"
                }`}
              />
            ))}
          </div>

          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-40"
          />
        </>
      )}

      <button
        type="button"
        onClick={toggle}
        aria-label={enabled ? "Disable snowfall effect" : "Enable snowfall effect"}
        title={enabled ? "Holiday Snow: On" : "Holiday Snow: Off"}
        className={`fixed bottom-4 left-4 z-50 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]/90 shadow-lg backdrop-blur-md transition hover:scale-105 ${
          enabled ? "text-sky-500 dark:text-sky-400" : "text-[var(--muted)] opacity-70"
        }`}
      >
        <Snowflake className="h-4 w-4" />
      </button>
    </>
  );
}
