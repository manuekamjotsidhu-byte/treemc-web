import React from "react";
import { ArrowUpRight } from "lucide-react";

const CREATORS = [
  { name: "VISHONOUS", handle: "VISHONOUS", country: "India", flag: "/flags/india.png", subs: "55K+", about: "Minecraft gameplay and tutorials", img: "/creators/vishonous.jpg" },
  { name: "Sanjit Gaming", handle: "SanjitGamingYT", country: "India", flag: "/flags/india.png", subs: "57K+", about: "Gaming videos, shorts and live streams", img: "/creators/sanjit-gaming.jpg" },
  { name: "RJ31 GamerZ", handle: "RJ31_GamerZ", country: null, flag: null, subs: "11K+", about: "Daily Minecraft SMP live streams", img: "/creators/rj31-gamerz.jpg" },
  { name: "FFSK GAMER", handle: "ffsk_gamer", country: "Pakistan", flag: null, subs: "10K+", about: "Gameplay, walkthroughs and live streams", img: "/creators/ffsk-gamer.jpg" },
];

export default function CreatorsSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-10 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Our community</span>
        <h2 className="mt-1 text-3xl font-extrabold sm:text-4xl">Creators who <span className="serif-it font-normal">trust</span> TreeMC</h2>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CREATORS.map((c) => (
          <a key={c.handle} href={`https://www.youtube.com/@${c.handle}`} target="_blank" rel="noopener noreferrer" className="card-clean group flex flex-col items-center rounded-3xl p-6 text-center transition hover:-translate-y-0.5">
            <img src={c.img} alt={`${c.name} channel picture`} width={96} height={96} loading="lazy" className="h-24 w-24 rounded-full border-4 border-[var(--lime)] object-cover" />
            <h3 className="mt-4 text-lg font-extrabold">{c.name}</h3>
            <p className="text-xs text-[var(--muted)]">@{c.handle}</p>
            <p className="mt-2 text-sm text-[var(--muted)]">{c.about}</p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold">
              {c.country && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1">
                  {c.flag && <img width="16" height="12" loading="lazy" decoding="async" src={c.flag} alt="" className="h-3 w-4 rounded-sm object-cover" />}
                  {c.flag ? c.country : `🇵🇰 ${c.country}`}
                </span>
              )}
              <span className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1">{c.subs} subscribers</span>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold group-hover:underline">Watch on YouTube <ArrowUpRight className="h-3.5 w-3.5" /></span>
          </a>
        ))}
      </div>
    </section>
  );
}
