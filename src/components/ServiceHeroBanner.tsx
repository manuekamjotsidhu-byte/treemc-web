import React from "react";

interface ServiceHeroBannerProps {
  badge: string;
  title: React.ReactNode;
  subtitle: string;
  image: string;
}

export default function ServiceHeroBanner({ badge, title, subtitle, image }: ServiceHeroBannerProps) {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border)] bg-white py-16 dark:bg-[#080c14] sm:py-24">
      <img width="1280" height="715"
        src={image}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="hero-settle absolute inset-0 h-full w-full scale-105 object-cover opacity-75 dark:opacity-45"
      />
      <div className="absolute inset-0 bg-white/75 dark:bg-[#080c14]/75" />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <span style={{ "--d": "0ms" } as React.CSSProperties} className="hero-stagger inline-block rounded-full border border-slate-900/10 bg-white/90 px-4 py-1 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-slate-900/85 dark:text-slate-200">
          {badge}
        </span>
        <h1 style={{ "--d": "60ms" } as React.CSSProperties} className="hero-stagger mt-4 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
          {title}
        </h1>
        <p style={{ "--d": "130ms" } as React.CSSProperties} className="hero-stagger mx-auto mt-3 max-w-2xl text-sm font-medium text-slate-700 dark:text-slate-300 sm:text-base">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
