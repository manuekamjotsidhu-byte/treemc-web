"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight, Cpu, HardDrive, Network, ShieldCheck } from "lucide-react";

const ServerNodeCanvas = dynamic(() => import("./ServerNodeCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      <span className="text-xs font-medium text-[var(--muted)]">Initializing 3D node view…</span>
    </div>
  ),
});

const NODES = [
  {
    id: "delhi-ryzen",
    region: "Delhi, India",
    cpu: "AMD Ryzen 9 9950X",
    storage: "Gen4 NVMe SSD",
    network: "1 Gbps · Low Latency IN",
    accent: "#d4f45a",
    speed: 1.15,
    href: "/minecraft-hosting",
    badge: "Flagship",
  },
  {
    id: "delhi-epyc",
    region: "Delhi, India",
    cpu: "AMD EPYC",
    storage: "Enterprise NVMe",
    network: "1 Gbps · DDoS Protected",
    accent: "#38bdf8",
    speed: 1.0,
    href: "/rust-hosting",
    badge: "Balanced",
  },
  {
    id: "noida-intel",
    region: "Noida, India",
    cpu: "Intel Xeon",
    storage: "NVMe SSD",
    network: "1 Gbps · Value Tier",
    accent: "#34d399",
    speed: 0.85,
    href: "/rdp-hosting",
    badge: "Value",
  },
  {
    id: "dubai",
    region: "Dubai, UAE",
    cpu: "Intel & AMD EPYC",
    storage: "Enterprise NVMe",
    network: "1 Gbps · MENA & India",
    accent: "#f59e0b",
    speed: 1.05,
    href: "/game-hosting",
    badge: "MENA",
  },
];

export default function Node3DShowcase() {
  const [selected, setSelected] = useState(NODES[0]);
  const [attackSpike, setAttackSpike] = useState(false);

  return (
    <section className="rv mx-auto max-w-6xl px-4 pb-14 sm:px-6">
      <div className="spotlight overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)]">
        <div className="grid items-center gap-6 p-5 sm:p-8 lg:grid-cols-[1.05fr_1fr]">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-lime-700 dark:text-[var(--lime)]">
              L3/L4/L7 DDoS Mitigation
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Live attack filtering at line rate
            </h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Red attack floods are dropped at the scrubbing shield while green player and app traffic passes straight to your node.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {NODES.map((n) => {
                const active = n.id === selected.id;
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setSelected(n)}
                    aria-pressed={active}
                    className={`flex min-h-[44px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                      active
                        ? "border-lime-600/60 bg-lime-500/10 text-[var(--ink)] dark:border-[var(--lime)]/60 dark:bg-[var(--lime)]/10"
                        : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block truncate font-semibold text-[var(--ink)]">{n.cpu}</span>
                      <span className="block truncate text-[11px]">{n.region}</span>
                    </span>
                    <span className="shrink-0 rounded-md border border-[var(--border)] px-1.5 py-0.5 text-[10px] font-semibold">
                      {n.badge}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5 text-xs sm:grid-cols-3">
              <div className="flex items-center gap-2">
                <Cpu className="h-4 w-4 shrink-0 text-lime-700 dark:text-[var(--lime)]" />
                <div className="min-w-0">
                  <div className="text-[10px] text-[var(--muted)]">Processor</div>
                  <div className="truncate font-semibold">{selected.cpu}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <HardDrive className="h-4 w-4 shrink-0 text-lime-700 dark:text-[var(--lime)]" />
                <div className="min-w-0">
                  <div className="text-[10px] text-[var(--muted)]">Storage</div>
                  <div className="truncate font-semibold">{selected.storage}</div>
                </div>
              </div>
              <div className="col-span-2 flex items-center gap-2 sm:col-span-1">
                <Network className="h-4 w-4 shrink-0 text-lime-700 dark:text-[var(--lime)]" />
                <div className="min-w-0">
                  <div className="text-[10px] text-[var(--muted)]">Network</div>
                  <div className="truncate font-semibold">{selected.network}</div>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href={selected.href}
                className="btn-lime inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold"
              >
                Explore {selected.region} plans <ArrowUpRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => setAttackSpike((prev) => !prev)}
                aria-pressed={attackSpike}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition ${
                  attackSpike
                    ? "border-red-500/60 bg-red-500/10 text-red-500"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:border-red-500/40"
                }`}
              >
                <ShieldCheck className="h-4 w-4" />
                {attackSpike ? "Stop Attack Spike" : "Simulate Attack Spike"}
              </button>
            </div>
          </div>

          <div className="relative h-[260px] w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] sm:h-[320px] lg:h-[360px]">
            <ServerNodeCanvas
              accentHex={selected.accent}
              speed={selected.speed}
              attackIntensity={attackSpike ? 2.4 : 1}
              label={`DDoS traffic filtering for ${selected.cpu} in ${selected.region}`}
            />
            <div className="pointer-events-none absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)]/85 px-2.5 py-1 backdrop-blur-md">
                <span className="inline-flex items-center gap-1.5 font-medium text-red-500">
                  <span className="h-2 w-2 rounded-full bg-red-500" />
                  Attack Blocked
                </span>
                <span className="text-[var(--muted)]">·</span>
                <span className="inline-flex items-center gap-1.5 font-medium text-emerald-500">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Real Passed
                </span>
              </div>
              <span className="hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]/85 px-2.5 py-1 font-medium text-[var(--muted)] backdrop-blur-md sm:inline-block">
                Drag to rotate
              </span>
            </div>
            <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg)]/80 px-3 py-1.5 text-[11px] backdrop-blur-md">
              <span className="font-semibold">{selected.region}</span>
              <span className={attackSpike ? "font-semibold text-red-500" : "text-emerald-600 dark:text-emerald-400"}>
                {attackSpike ? "Mitigating flood spike · Clean traffic protected" : "Clean traffic protected"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
