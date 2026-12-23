"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SOFTWARE, type GameSubGroup, type Software } from "../data/software";

const GROUPS: Software["group"][] = ["Games", "Bots", "Web"];
const SUBGROUPS: ("All games" | GameSubGroup)[] = ["All games", "Minecraft", "Survival & Sandbox", "FPS & Source", "Roleplay & Racing"];

export default function SoftwareLibrary() {
  const [group, setGroup] = useState<Software["group"]>("Games");
  const [sub, setSub] = useState<(typeof SUBGROUPS)[number]>("All games");
  const items = SOFTWARE.filter((x) => x.group === group && (group !== "Games" || sub === "All games" || x.subGroup === sub));

  return (
    <section className="section">
      <div role="group" aria-label="Kind" className="flex flex-wrap gap-2">
        {GROUPS.map((g) => (
          <button key={g} type="button" aria-pressed={g === group} onClick={() => setGroup(g)} className="choice">{g === "Web" ? "Websites" : g}</button>
        ))}
      </div>
      {group === "Games" && (
        <label className="mt-4 inline-flex items-center gap-3 text-sm font-medium">
          Type
          <select value={sub} onChange={(e) => setSub(e.target.value as (typeof SUBGROUPS)[number])} className="field font-normal">
            {SUBGROUPS.map((s) => <option key={s} value={s}>{s.replace("&", "and")}</option>)}
          </select>
        </label>
      )}
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((x) => {
          const photo = /\.(jpg|webp)$/.test(x.img);
          return (
            <li key={x.name} className="card-clean flex flex-col overflow-hidden rounded-xl">
              <img width={400} height={200} src={x.img} alt="" loading="lazy" className={`aspect-[2/1] w-full border-b border-[var(--border)] bg-[var(--surface)] ${photo ? "object-cover" : "object-contain p-6"}`} />
              <div className="flex grow flex-col p-5">
                <h2 className="text-lg tracking-tight">{x.name}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">{x.text}</p>
                <div className="mt-auto flex gap-6 pt-3 text-sm">
                  <Link href={x.href} aria-label={`Plans for ${x.name}`} className="link inline-flex min-h-[44px] items-center">Plans</Link>
                  <Link href={`/guides/${x.guide}`} aria-label={`Guide for ${x.name}`} className="link inline-flex min-h-[44px] items-center">Guide</Link>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
