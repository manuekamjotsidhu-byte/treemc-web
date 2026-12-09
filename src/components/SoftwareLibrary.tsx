"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SOFTWARE, type Software } from "../data/software";

const GROUPS = ["Minecraft", "Games", "Bots", "Web"] as const;

export default function SoftwareLibrary({ heading = true }: { heading?: boolean }) {
  const [group, setGroup] = useState<Software["group"]>("Minecraft");
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      {heading && (
        <div className="mb-6">
          <span className="kicker">Game &amp; software library</span>
          <h2 className="mt-1 text-3xl font-extrabold sm:text-4xl">Pick what you want to <span className="serif-it font-normal">host</span></h2>
        </div>
      )}
      <div className="mb-8 flex gap-1 overflow-x-auto border-b border-[var(--border)]">
        {GROUPS.map((g) => (
          <button key={g} type="button" aria-pressed={g === group} onClick={() => setGroup(g)} className={`-mb-px shrink-0 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-bold uppercase tracking-wide transition ${g === group ? "border-[var(--lime)] text-[var(--ink)]" : "border-transparent text-[var(--muted)] hover:text-[var(--ink)]"}`}>{g}</button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {SOFTWARE.filter((x) => x.group === group).map((x) => {
          const photo = x.img.endsWith(".jpg");
          return (
            <div key={x.name} className="card-clean flex flex-col overflow-hidden rounded-3xl transition hover:-translate-y-0.5">
              <div className="relative h-28 bg-slate-100">
                <img width="400" height="300" src={x.img} alt={x.name} loading="lazy" className={`absolute h-full w-full ${photo ? "inset-0 object-cover" : "inset-0 object-contain p-5"}`} />
              </div>
              <div className="flex grow flex-col p-4">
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
