import React from "react";

export default function PageIntro({ kicker, title, text }: { kicker: string; title: React.ReactNode; text: string }) {
  return (
    <div className="relative mx-auto max-w-3xl px-4 pt-16 text-center sm:px-6 sm:pt-20">
      <div className="pointer-events-none absolute left-1/2 top-10 hidden h-48 w-[36rem] -translate-x-1/2 rounded-full bg-[var(--lime)]/10 blur-3xl dark:block" aria-hidden="true" />
      <span className="relative inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[var(--muted)] dark:border-[var(--lime)]/30 dark:text-[var(--lime)]">{kicker}</span>
      <h1 className="relative mt-4 text-4xl font-extrabold tracking-tight sm:text-6xl">{title}</h1>
      <p className="relative mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">{text}</p>
    </div>
  );
}
