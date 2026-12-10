import React from "react";
import { ArrowRight, MessageSquare } from "lucide-react";
import catalog from "../data/catalog.json";

interface ServiceHeroBannerProps {
  badge: string;
  title: React.ReactNode;
  subtitle: string;
  image: string;
}

/** Left-aligned service hero: photo fades in from the right, heading in wide uppercase type. */
export default function ServiceHeroBanner({ badge, title, subtitle, image }: ServiceHeroBannerProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-[var(--border)] bg-[var(--bg)] text-[var(--ink)]">
      <img
        width="1280"
        height="715"
        src={image}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-y-0 right-0 -z-10 h-full w-full object-cover opacity-90 dark:opacity-60 md:w-[62%]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[var(--bg)] from-30% via-[var(--bg)]/85 via-55% to-[var(--bg)]/10" />
      <div className="absolute inset-0 -z-10 bg-[var(--bg)]/55 md:hidden" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-[var(--bg)] to-transparent" />
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-14 sm:px-6 sm:py-24">
        <p className="kicker">{badge}</p>
        <h1 className="mt-4 max-w-3xl text-4xl sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">{subtitle}</p>
        <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
          <a href="#plans" className="btn-lime inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-bold uppercase tracking-wide">
            See plans <ArrowRight className="h-4 w-4" />
          </a>
          <a href={catalog.discordUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-md border border-[var(--border)] bg-[var(--bg)]/60 px-6 py-3 text-sm font-bold uppercase tracking-wide text-[var(--ink)] transition hover:border-[var(--muted)]">
            <MessageSquare className="h-4 w-4" /> Ask on Discord
          </a>
        </div>
      </div>
    </section>
  );
}
