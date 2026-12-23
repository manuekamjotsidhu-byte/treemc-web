"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, ShieldOff } from "lucide-react";
import type { AttackKind, DemoStats } from "./ServerNodeCanvas";

const ServerNodeCanvas = dynamic(() => import("./ServerNodeCanvas"), {
  ssr: false,
  loading: () => <Loading />,
});

function Loading() {
  return <div className="flex h-full w-full items-center justify-center text-xs font-medium text-white/60">Loading the demo…</div>;
}

const ATTACKS: { id: AttackKind; label: string; about: string }[] = [
  { id: "udp", label: "UDP flood", about: "Huge amounts of junk packets, sent to fill the network line." },
  { id: "syn", label: "SYN flood", about: "Fake connections that never finish, sent to use up every open slot." },
  { id: "http", label: "Web flood", about: "Page requests that look like real visitors until each one is checked." },
  { id: "mc", label: "Minecraft bots", about: "Fake players that join in waves to fill the server." },
];

const START: DemoStats = { blocked: 0, passed: 0, lost: 0, load: 18 };
const pick = (on: boolean) =>
  on
    ? "border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-950"
    : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]";

export default function Node3DShowcase() {
  const [attack, setAttack] = useState(ATTACKS[0]);
  const [filterOn, setFilterOn] = useState(true);
  const [big, setBig] = useState(false);
  const [stats, setStats] = useState(START);
  const [near, setNear] = useState(false);
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "300px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const hot = stats.load > 65;
  const cards = [
    { label: "Attacks blocked", value: stats.blocked.toLocaleString("en-IN"), tone: "text-red-600 dark:text-red-400" },
    { label: "Players connected", value: stats.passed.toLocaleString("en-IN"), tone: "text-emerald-700 dark:text-emerald-400" },
    { label: "Players dropped", value: stats.lost.toLocaleString("en-IN"), tone: stats.lost ? "text-red-600 dark:text-red-400" : "" },
  ];

  return (
    <section ref={section} className="rv mx-auto max-w-6xl px-4 pb-14 sm:px-6">
      <div className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)]">
        <div className="grid gap-x-8 gap-y-6 p-5 sm:p-8 lg:grid-cols-[1fr_1.35fr] lg:grid-rows-[auto_1fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--muted)]">DDoS Protection</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">See how attack filtering works</h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              Red is an attack, green is your players. Turn the filter off to see what your server would face without it.
            </p>
          </div>

          <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div className="h-[270px] overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220] sm:h-[350px]">
              {near ? (
                <ServerNodeCanvas attack={attack.id} filterOn={filterOn} big={big} onStats={setStats} label={`Animation of a ${attack.label} with the filter ${filterOn ? "on" : "off"}`} />
              ) : (
                <Loading />
              )}
            </div>

            <div className="mt-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <div className="flex items-baseline justify-between gap-3 text-sm font-semibold">
                <span>Server load</span>
                <span className={`tabular-nums ${hot ? "text-red-600 dark:text-red-400" : "text-emerald-700 dark:text-emerald-400"}`}>{stats.load}%</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-500/20">
                <div className={`h-full rounded-full transition-[width,background-color] duration-300 ${hot ? "bg-red-500" : "bg-emerald-500"}`} style={{ width: `${stats.load}%` }} />
              </div>
              {!stats.still && <dl className="mt-4 grid grid-cols-3 gap-3">
                {cards.map((c) => (
                  <div key={c.label} className="flex flex-col-reverse justify-end">
                    <dt className="text-xs text-[var(--muted)]">{c.label}</dt>
                    <dd className={`text-xl font-semibold tabular-nums tracking-tight sm:text-2xl ${c.tone}`}>{c.value}</dd>
                  </div>
                ))}
              </dl>}
            </div>
            <p className="mt-2 text-xs text-[var(--muted)]">{stats.still ? "Demo only, not live traffic." : "Demo only. The numbers count this animation, not live traffic."}</p>
          </div>

          <div className="flex flex-col gap-5">
            <div>
              <p id="attack-type" className="mb-2 text-sm font-semibold">Attack type</p>
              <div role="group" aria-labelledby="attack-type" className="grid grid-cols-2 gap-2">
                {ATTACKS.map((a) => (
                  <button key={a.id} type="button" aria-pressed={a.id === attack.id} onClick={() => setAttack(a)} className={`min-h-[44px] rounded-xl border px-3 text-sm font-semibold transition ${pick(a.id === attack.id)}`}>
                    {a.label}
                  </button>
                ))}
              </div>
              <p className="mt-2.5 min-h-[2.75rem] text-sm leading-relaxed text-[var(--muted)]">{attack.about}</p>
            </div>

            <div>
              <p id="attack-size" className="mb-2 text-sm font-semibold">Attack size</p>
              <div role="group" aria-labelledby="attack-size" className="grid grid-cols-2 gap-2">
                {[false, true].map((b) => (
                  <button key={String(b)} type="button" aria-pressed={big === b} onClick={() => setBig(b)} className={`min-h-[44px] rounded-xl border px-3 text-sm font-semibold transition ${pick(big === b)}`}>
                    {b ? "Large" : "Normal"}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-auto">
              <button
                type="button"
                onClick={() => setFilterOn((v) => !v)}
                className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold ${filterOn ? "border border-red-500/50 text-red-700 transition hover:bg-red-500/10 dark:text-red-300" : "btn-lime"}`}
              >
                {filterOn ? <ShieldOff className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />}
                {filterOn ? "Turn the filter off" : "Turn the filter back on"}
              </button>
              <p aria-live="polite" className="mt-2.5 min-h-[2.75rem] text-sm leading-relaxed text-[var(--muted)]">
                {filterOn ? "Filter on: the attack stops at the filter and players get through." : "Filter off: the attack reaches the server and players start to drop."}
              </p>
              <Link href="/minecraft-hosting" className="mt-1 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold hover:underline">
                See Minecraft plans <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
