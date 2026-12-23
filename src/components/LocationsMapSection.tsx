"use client";

import React, { useState } from "react";
import Link from "next/link";
import { REGIONS } from "../data/regions";

/** The map and the list select the same country, so details appear once. */
export default function LocationsMapSection() {
  const [active, setActive] = useState(REGIONS[0].name);
  return (
    <section className="section grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
      <ul className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
        {REGIONS.map((r) => {
          const open = r.name === active;
          return (
            <li key={r.name}>
              <button type="button" aria-expanded={open} onClick={() => setActive(r.name)} className="flex min-h-[56px] w-full items-center gap-4 text-left">
                <img src={r.flag} alt="" width={27} height={18} className="h-[18px] w-[27px] rounded-[3px] object-cover" />
                <span className={`text-lg font-semibold ${open ? "text-[var(--accent)]" : ""}`}>{r.name}</span>
              </button>
              {open && (
                <div className="pb-6 pl-[43px]">
                  <p>{r.services}</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">{r.cpus}</p>
                  <Link href={`${r.href}?country=${r.name}`} className="btn btn-secondary mt-4">See plans in {r.name}</Link>
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <div className="relative self-start lg:sticky lg:top-28">
        <img src="/images/world-map.svg" alt="" width={201} height={97} className="h-auto w-full select-none opacity-30 dark:invert" />
        {REGIONS.map((r) => {
          const on = r.name === active;
          return (
            <button key={r.name} type="button" aria-label={`Show ${r.name}`} aria-pressed={on} onClick={() => setActive(r.name)} style={{ left: r.x, top: r.y }} className="absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center">
              <span className={`rounded-full border-2 border-[var(--bg)] transition-all ${on ? "h-5 w-5 bg-[var(--accent)]" : "h-3.5 w-3.5 bg-[var(--muted)]"}`} />
            </button>
          );
        })}
      </div>
    </section>
  );
}
