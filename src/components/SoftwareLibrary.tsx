"use client";

import React, { useState } from "react";
import SlidingTabs from "./SlidingTabs";
import Link from "next/link";
import { SOFTWARE, type GameSubGroup, type Software } from "../data/software";

const GROUPS = ["Games", "Bots", "Web"] as const;
const GAME_SUBGROUPS: ("All Games" | GameSubGroup)[] = [
  "All Games",
  "Minecraft",
  "Survival & Sandbox",
  "FPS & Source",
  "Roleplay & Racing",
];

export default function SoftwareLibrary({ heading = true }: { heading?: boolean }) {
  const [group, setGroup] = useState<Software["group"]>("Games");
  const [subGroup, setSubGroup] = useState<"All Games" | GameSubGroup>("All Games");

  const items = SOFTWARE.filter((x) => {
    if (x.group !== group) return false;
    if (group === "Games" && subGroup !== "All Games" && x.subGroup !== subGroup) return false;
    return true;
  });

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      {heading && (
        <div className="mb-6 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--muted)]">Game &amp; software library</span>
          <h2 className="mt-1 text-3xl font-semibold sm:text-4xl">Pick what you want to <span className="serif-it font-normal">host</span></h2>
        </div>
      )}
      <SlidingTabs
        label="Software type"
        tabs={GROUPS.map((g) => ({ id: g, label: g }))}
        active={group}
        onChange={(g) => setGroup(g as Software["group"])}
        className="mb-4 flex flex-wrap justify-center gap-2"
        tabClass="rounded-full border px-4 py-2"
        activeText="border-transparent text-[var(--lime-ink)]"
        idleClass="border-[var(--border)] bg-[var(--card)]"
        markerClass="rounded-full bg-[var(--lime)]"
      />
      {group === "Games" && (
        <div className="mb-8 flex flex-wrap justify-center gap-1.5">
          {GAME_SUBGROUPS.map((sg) => (
            <button
              key={sg}
              type="button"
              aria-pressed={sg === subGroup}
              onClick={() => setSubGroup(sg)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                sg === subGroup
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                  : "border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              {sg}
            </button>
          ))}
        </div>
      )}
      {group !== "Games" && <div className="mb-8" />}
      <div key={`${group}-${subGroup}`} className="swap-kids grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {items.map((x) => {
          const photo = x.img.endsWith(".jpg") || x.img.endsWith(".webp");
          return (
            <div key={x.name} className="card-clean flex flex-col overflow-hidden rounded-3xl transition hover:-translate-y-0.5">
              <div className="relative h-28 bg-slate-100 dark:bg-slate-900/60">
                <img width="400" height="300" src={x.img} alt={x.name} loading="lazy" className={`absolute h-full w-full ${photo ? "inset-0 object-cover" : "inset-0 object-contain p-5"}`} />
              </div>
              <div className="flex grow flex-col p-4">
                {x.subGroup && (
                  <span className="mb-1 text-[10px] font-bold uppercase tracking-wider text-lime-700 dark:text-[var(--lime)]">
                    {x.subGroup}
                  </span>
                )}
                <h3 className="text-sm font-bold">{x.name}</h3>
                <p className="mt-1 text-xs text-[var(--muted)]">{x.text}</p>
                <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-3 text-xs font-bold">
                  <Link href={x.href} className="hover:underline">Plans →</Link>
                  <Link href={`/guides/${x.guide}`} className="text-[var(--muted)] hover:underline">Guide</Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
