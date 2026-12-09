import React from "react";

interface ServiceHeroBannerProps {
  badge: string;
  title: React.ReactNode;
  subtitle: string;
  image: string;
}

export default function ServiceHeroBanner({ badge, title, subtitle, image }: ServiceHeroBannerProps) {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border)] bg-white py-20 dark:bg-[#050a14] sm:py-28">
      <img width="1280" height="715"
        src={image}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full scale-105 object-cover opacity-45 dark:opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-white/65 via-white/75 to-[var(--bg)] dark:from-[#050a14]/55 dark:via-[#050a14]/70 dark:to-[var(--bg)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-72 w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--lime)]/10 blur-3xl dark:block" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-white/90 px-4 py-1.5 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur-md dark:border-[var(--lime)]/30 dark:bg-[var(--lime)]/10 dark:text-[var(--lime)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--lime)] shadow-[0_0_10px_var(--lime)]" aria-hidden="true" />
          {badge}
        </span>
        <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-6xl">
          {title}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base font-medium leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
