"use client";

import React, { useEffect, useRef } from "react";

interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  phase: number;
  rot: number;
  vrot: number;
  crystal: boolean;
  alpha: number;
}

/** Snow sits behind the page content. `contained` draws it inside a positioned parent, such as the hero. */
export default function ChristmasEffects({ contained = false }: { contained?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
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

    const count = w < 640 ? 22 : 48;
    const flakes: Flake[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: i % 5 === 0 ? 3.8 + Math.random() * 2.4 : 1.4 + Math.random() * 2.4,
      vy: 0.45 + Math.random() * 0.9,
      vx: -0.25 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI,
      vrot: (Math.random() - 0.5) * 0.02,
      crystal: i % 5 === 0,
      alpha: 0.2 + Math.random() * 0.4,
    }));

    const drawCrystal = (x: number, y: number, r: number, rot: number, color: string) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.lineCap = "round";
      for (let a = 0; a < 3; a++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(-r, 0);
        ctx.lineTo(r, 0);
        ctx.stroke();
      }
      ctx.restore();
    };

    let tick = 0;
    const draw = () => {
      if (!document.hidden) {
        tick += 0.015;
        ctx.clearRect(0, 0, w, h);
        const isDark = document.documentElement.classList.contains("dark");

        for (const f of flakes) {
          f.y += f.vy;
          f.x += f.vx + Math.sin(tick + f.phase) * 0.32;
          f.rot += f.vrot;
          if (f.y > h + 10) {
            f.y = -10;
            f.x = Math.random() * w;
          }
          if (f.x > w + 10) f.x = -10;
          if (f.x < -10) f.x = w + 10;

          const color = isDark
            ? `rgba(255, 255, 255, ${f.alpha})`
            : `rgba(96, 165, 250, ${f.alpha * 0.78})`;

          if (f.crystal) {
            drawCrystal(f.x, f.y, f.r, f.rot, color);
          } else {
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fillStyle = color;
            ctx.fill();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none inset-0 ${contained ? "absolute -z-10" : "fixed z-0"}`}
    />
  );
}
