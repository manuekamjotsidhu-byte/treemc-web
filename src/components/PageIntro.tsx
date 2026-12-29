import React from "react";

export default function PageIntro({ kicker, title, text }: { kicker: string; title: React.ReactNode; text: string }) {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-14 text-center sm:px-6">
      <span style={{ "--d": "0ms" } as React.CSSProperties} className="hero-stagger inline-block text-xs font-bold uppercase tracking-[0.18em] text-[var(--muted)]">{kicker}</span>
      <h1 style={{ "--d": "60ms" } as React.CSSProperties} className="hero-stagger mt-2 text-3xl font-semibold sm:text-5xl">{title}</h1>
      <p style={{ "--d": "130ms" } as React.CSSProperties} className="hero-stagger mt-3 text-sm text-[var(--muted)] sm:text-base">{text}</p>
    </div>
  );
}
