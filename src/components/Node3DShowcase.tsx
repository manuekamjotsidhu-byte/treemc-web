"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Activity, ArrowUpRight, Cpu, Flame, HardDrive, Network, ShieldCheck, Zap } from "lucide-react";

const ServerNodeCanvas = dynamic(() => import("./ServerNodeCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      <span className="text-xs font-medium text-[var(--muted)]">Initializing 3D scrubbing view…</span>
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
    href: "/game-hosting/minecraft",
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
    href: "/game-hosting/rust",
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
    cpu: "Intel Xeon",
    storage: "Enterprise NVMe",
    network: "1 Gbps · MENA & India",
    accent: "#f59e0b",
    speed: 1.05,
    href: "/game-hosting",
    badge: "MENA",
  },
];

const ATTACK_PROFILES = [
  { id: "udp", label: "UDP Flood", layer: "L4 · Volumetric", baseDropped: 420, spikeDropped: 18400, unit: "Kpps", intensity: 2.3 },
  { id: "syn", label: "SYN Flood", layer: "L4 · State Table", baseDropped: 280, spikeDropped: 12600, unit: "Kpps", intensity: 2.0 },
  { id: "http", label: "HTTP L7", layer: "L7 · Request Flood", baseDropped: 19, spikeDropped: 680, unit: "Krps", intensity: 1.85 },
  { id: "mc", label: "MC Bot Flood", layer: "Game · RakNet/TCP", baseDropped: 110, spikeDropped: 5400, unit: "conns/s", intensity: 2.5 },
] as const;

export default function Node3DShowcase() {
  const [selected, setSelected] = useState(NODES[0]);
  const [profile, setProfile] = useState<(typeof ATTACK_PROFILES)[number]>(ATTACK_PROFILES[0]);
  const [attackSpike, setAttackSpike] = useState(false);
  const [jitter, setJitter] = useState(0);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const id = window.setInterval(() => {
      setJitter((Math.random() - 0.5) * 0.08);
    }, 900);
    return () => window.clearInterval(id);
  }, [inView]);

  const blockedVal = Math.max(
    1,
    Math.round((attackSpike ? profile.spikeDropped : profile.baseDropped) * (1 + jitter))
  );
  const cleanGbps = (attackSpike ? 0.84 : 0.72) + jitter * 0.25;
  const scrubPct = attackSpike
    ? Math.min(99.99, Math.max(99.91, 99.95 + jitter * 0.9))
    : Math.min(100, Math.max(99.91, 99.96 + jitter * 0.8));

  return (
    <section ref={sectionRef} className="rv mx-auto max-w-6xl px-4 pb-14 sm:px-6">
      <div className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] shadow-xl shadow-slate-900/5">
        <div className="grid items-center gap-6 p-5 sm:p-8 lg:grid-cols-[1.02fr_1.08fr]">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-700 dark:text-emerald-300">
              <span className={`h-2 w-2 rounded-full ${attackSpike ? "bg-red-500 animate-ping" : "bg-emerald-500"}`} />
              L3 / L4 / L7 DDoS Mitigation
            </div>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Live attack filtering at line rate
            </h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Red attack floods are scrubbed at the edge shield before reaching your container, while clean green player and app traffic passes straight through with sub-millisecond overhead.
            </p>

            {/* Attack vector selector */}
            <div className="mt-5">
              <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
                Simulated attack vector
              </span>
              <div className="flex flex-wrap gap-1.5">
                {ATTACK_PROFILES.map((ap) => {
                  const active = ap.id === profile.id;
                  return (
                    <button
                      key={ap.id}
                      type="button"
                      onClick={() => setProfile(ap)}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                        active
                          ? attackSpike
                            ? "border-red-500/60 bg-red-500/15 text-red-600 dark:text-red-400"
                            : "border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-950"
                          : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]"
                      }`}
                    >
                      <Flame className="h-3 w-3" />
                      {ap.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Node selector */}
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
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
                  attackSpike
                    ? "border-red-500/70 bg-red-500/15 text-red-600 shadow-sm shadow-red-500/20 dark:text-red-400"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:border-red-500/50"
                }`}
              >
                {attackSpike ? <Zap className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />}
                {attackSpike ? "Stop Attack Spike" : "Simulate Attack Spike"}
              </button>
            </div>
          </div>

          {/* 3D Scrubbing Viewport + Live Telemetry HUD */}
          <div className="flex flex-col gap-3">
            <div
              className={`relative h-[280px] w-full overflow-hidden rounded-2xl border transition-colors duration-300 sm:h-[340px] lg:h-[370px] ${
                attackSpike
                  ? "border-red-500/50 bg-slate-950"
                  : "border-[var(--border)] bg-[var(--surface)]"
              }`}
            >
              {/* Ambient scrubbing glow */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                  attackSpike
                    ? "bg-[radial-gradient(circle_at_35%_50%,rgba(239,68,68,0.22),transparent_55%),radial-gradient(circle_at_78%_50%,rgba(16,185,129,0.18),transparent_50%)] opacity-100"
                    : "bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.10),transparent_60%)] opacity-80"
                }`}
              />

              {inView ? (
                <ServerNodeCanvas
                  accentHex={attackSpike ? "#ef4444" : selected.accent}
                  speed={selected.speed}
                  attackIntensity={attackSpike ? profile.intensity : 1}
                  label={`DDoS traffic filtering for ${selected.cpu} in ${selected.region}`}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <span className="text-xs font-medium text-[var(--muted)]">Scroll into view to load 3D scrubbing view</span>
                </div>
              )}

              <div className="pointer-events-none absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)]/85 px-2.5 py-1 backdrop-blur-md">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-red-500">
                    <span className="h-2 w-2 rounded-full bg-red-500" />
                    Attack Dropped
                  </span>
                  <span className="text-[var(--muted)]">·</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-500">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Clean Passed
                  </span>
                </div>
                <span className="rounded-xl border border-[var(--border)] bg-[var(--bg)]/85 px-2.5 py-1 font-semibold text-[var(--muted)] backdrop-blur-md">
                  {profile.layer}
                </span>
              </div>

              <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-col gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)]/85 px-3 py-2 text-[11px] backdrop-blur-md">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[var(--ink)]">{selected.region} · {profile.label}</span>
                  <span className={attackSpike ? "font-bold text-red-500" : "font-semibold text-emerald-600 dark:text-emerald-400"}>
                    {attackSpike ? "Mitigating flood spike" : "Edge shield nominal"}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-500/20">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      attackSpike ? "bg-gradient-to-r from-red-500 via-amber-400 to-emerald-500" : "bg-emerald-500"
                    }`}
                    style={{ width: `${attackSpike ? 92 : 24}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Live simulated telemetry cards */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5">
                <div className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                  <Flame className="h-3 w-3 text-red-500" /> Blocked
                </div>
                <div className="mt-1 font-mono text-sm font-extrabold tabular-nums text-red-500 sm:text-base">
                  {blockedVal.toLocaleString()}
                  <span className="ml-1 text-[10px] font-medium text-[var(--muted)]">{profile.unit}</span>
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5">
                <div className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                  <Activity className="h-3 w-3 text-emerald-500" /> Passed
                </div>
                <div className="mt-1 font-mono text-sm font-extrabold tabular-nums text-emerald-600 dark:text-emerald-400 sm:text-base">
                  {cleanGbps.toFixed(2)}
                  <span className="ml-1 text-[10px] font-medium text-[var(--muted)]">Gbps</span>
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5">
                <div className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                  <ShieldCheck className="h-3 w-3 text-blue-500" /> Scrubbed
                </div>
                <div className="mt-1 font-mono text-sm font-extrabold tabular-nums text-[var(--ink)] sm:text-base">
                  {scrubPct.toFixed(2)}%
                  <span className="ml-1 hidden text-[10px] font-medium text-[var(--muted)] sm:inline">&lt;1ms</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
