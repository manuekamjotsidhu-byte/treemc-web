import React from "react";
import { ArrowUpRight } from "lucide-react";
import SectionHead from "./SectionHead";

const CREATORS = [
  { name: "VISHONOUS", handle: "VISHONOUS", subs: "55K+", about: "Minecraft gameplay and tutorials", img: "/creators/vishonous.jpg" },
  { name: "Sanjit Gaming", handle: "SanjitGamingYT", subs: "57K+", about: "Gaming videos, shorts and live streams", img: "/creators/sanjit-gaming.jpg" },
  { name: "RJ31 GamerZ", handle: "RJ31_GamerZ", subs: "11K+", about: "Daily Minecraft SMP live streams", img: "/creators/rj31-gamerz.jpg" },
  { name: "FFSK GAMER", handle: "ffsk_gamer", subs: "10K+", about: "Gameplay, walkthroughs and live streams", img: "/creators/ffsk-gamer.jpg" },
];

export default function CreatorsSection() {
  return (
    <section className="border-y border-[var(--border)] bg-[var(--surface)]">
      <div className="section">
        <SectionHead title="Creators running on TreeMC" />
        <ul className="grid gap-x-12 sm:grid-cols-2">
          {CREATORS.map((c) => (
            <li key={c.handle} className="border-t border-[var(--border)]">
              <a href={`https://www.youtube.com/@${c.handle}`} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5 py-5">
                <img src={c.img} alt="" width={64} height={64} loading="lazy" className="h-16 w-16 shrink-0 rounded-full object-cover" />
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-semibold group-hover:text-[var(--accent)]">{c.name}</span>
                  <span className="block text-sm text-[var(--muted)]">{c.about}</span>
                  <span className="block text-sm text-[var(--muted)]">{c.subs} subscribers on YouTube</span>
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-[var(--muted)]" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
