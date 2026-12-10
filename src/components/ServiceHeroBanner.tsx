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
    <section className="premium-band relative isolate overflow-hidden border-b border-[var(--border)] bg-[#070b16] text-white">
      <img
        width="1280"
        height="715"
        src={image}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-y-0 right-0 -z-10 h-full w-full object-cover opacity-60 md:w-[62%]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#070b16] from-30% via-[#070b16]/85 via-55% to-[#070b16]/20" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-[#070b16] to-transparent" />
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-14 sm:px-6 sm:py-24">
        <p className="kicker">{badge}</p>
        <h1 className="mt-4 max-w-3xl text-4xl sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">{subtitle}</p>
        <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
          <a href="#plans" className="btn-lime inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-bold uppercase tracking-wide">
            See plans <ArrowRight className="h-4 w-4" />
          </a>
          <a href={catalog.discordUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:border-white/60">
            <MessageSquare className="h-4 w-4" /> Ask on Discord
          </a>
        </div>
      </div>
    </section>
  );
}
