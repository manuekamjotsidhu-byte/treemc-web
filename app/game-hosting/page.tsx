"use client";

import React, { useState } from "react";
import Link from "next/link";
import catalog from "../../src/data/catalog.json";
import { useCurrency } from "../../src/context/CurrencyContext";
import PageIntro from "../../src/components/PageIntro";
import PlanSpecs from "../../src/components/PlanSpecs";
import { CtaBanner } from "../../src/components/ServiceDetails";
import SoftwareLibrary from "../../src/components/SoftwareLibrary";
import { MC_CPUS, inRegion, orderUrl } from "../../src/lib/order";

type GameCategory = "all" | "minecraft" | "palworld" | "rust" | "fps" | "survival" | "roleplay";

const SUBCATEGORIES: { id: GameCategory; label: string }[] = [
  { id: "all", label: "All Games" },
  { id: "minecraft", label: "Minecraft" },
  { id: "palworld", label: "Palworld" },
  { id: "rust", label: "Rust" },
  { id: "fps", label: "CS2 & FPS / Source" },
  { id: "survival", label: "Survival & Sandbox" },
  { id: "roleplay", label: "FiveM & Roleplay" },
];

export default function GameHostingPage() {
  const { formatPrice } = useCurrency();
  const [cat, setCat] = useState<GameCategory>("all");
  const [mcRegion, setMcRegion] = useState<"India" | "Dubai">("India");
  const [mcCpu, setMcCpu] = useState<"xeon" | "epyc" | "ryzen">("xeon");

  const mcPlans = (mcCpu === "xeon" ? catalog.mcBudget : mcCpu === "epyc" ? catalog.mcPerf : catalog.mcRyzen).map((p) => inRegion(p, mcRegion));

  const show = (id: Exclude<GameCategory, "all">) => cat === "all" || cat === id;

  return (
    <div>
      <PageIntro
        kicker="Game hosting"
        title={<>Dedicated <span className="serif-it font-normal">game servers</span></>}
        text="Minecraft, Palworld, Rust, Counter-Strike 2, FiveM, Valheim, Terraria, ARK, Project Zomboid, V Rising, Satisfactory and more on one instant Pterodactyl panel."
      />

      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <div className="flex flex-wrap justify-center gap-2">
          {SUBCATEGORIES.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={cat === s.id}
              onClick={() => setCat(s.id)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                cat === s.id ? "btn-lime" : "card-clean text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {show("minecraft") && (
        <section id="minecraft" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-12 sm:px-6">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">Game subcategory</span>
              <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">Minecraft (Java &amp; Bedrock)</h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Paper, Purpur, Fabric, Forge, Velocity and Bedrock crossplay.{" "}
                <Link href="/minecraft-hosting" className="font-semibold text-[var(--ink)] underline">
                  Plan finder &amp; specs →
                </Link>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="card-clean inline-flex rounded-2xl p-1">
                {(["India", "Dubai"] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      setMcRegion(r);
                      if (!(MC_CPUS[r] as readonly string[]).includes(mcCpu)) setMcCpu("xeon");
                    }}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                      mcRegion === r ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950" : "text-[var(--muted)]"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <div className="card-clean inline-flex rounded-2xl p-1">
                <button type="button" onClick={() => setMcCpu("xeon")} className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${mcCpu === "xeon" ? "btn-lime" : "text-[var(--muted)]"}`}>Intel Xeon</button>
                <button type="button" onClick={() => setMcCpu("epyc")} className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${mcCpu === "epyc" ? "btn-lime" : "text-[var(--muted)]"}`}>AMD EPYC</button>
                {mcRegion === "India" && (
                  <button type="button" onClick={() => setMcCpu("ryzen")} className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${mcCpu === "ryzen" ? "btn-lime" : "text-[var(--muted)]"}`}>Ryzen 9 9950X</button>
                )}
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {mcPlans.slice(0, 6).map((p: any) => (
              <div key={p.id} className="card-clean flex flex-col rounded-3xl p-6">
                <h3 className="text-lg font-bold">{p.name}</h3>
                <p className="mt-0.5 text-xs text-[var(--muted)]">{mcRegion} · Java &amp; Bedrock</p>
                <p className="mt-3 text-3xl font-extrabold">{formatPrice(p.price)}<span className="text-xs font-normal text-[var(--muted)]">/month</span></p>
                <PlanSpecs specs={[["ram", "Memory", p.ram], ["cpu", "CPU", p.cpu], ["storage", "Storage", p.nvme], ["shield", "Backups", `${p.backups} Offsite Backups`]]} />
                <a href={orderUrl(p, mcRegion)} target="_blank" rel="noopener noreferrer" className="btn-lime mt-5 block rounded-xl py-2.5 text-center text-xs font-bold">Order Now ↗</a>
              </div>
            ))}
          </div>
        </section>
      )}

      {show("palworld") && (
        <section id="palworld" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-12 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">Game subcategory</span>
          <h2 className="mt-1 mb-5 text-2xl font-extrabold sm:text-3xl">Palworld</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {(catalog.palworldPlans as any[]).map((p) => (
              <div key={p.id} className="card-clean flex flex-col rounded-3xl p-6">
                <h3 className="text-lg font-bold">{p.name}</h3>
                <p className="mt-0.5 text-xs text-[var(--muted)]">{p.region} · SteamCMD</p>
                <p className="mt-3 text-3xl font-extrabold">{formatPrice(p.price)}<span className="text-xs font-normal text-[var(--muted)]">/month</span></p>
                <PlanSpecs specs={[["ram", "Memory", p.ram], ["cpu", "CPU", p.cpu], ["storage", "Storage", p.storage], ["shield", "Protection", "DDoS Protection"]]} />
                <a href={orderUrl(p)} target="_blank" rel="noopener noreferrer" className="btn-lime mt-5 block rounded-xl py-2.5 text-center text-xs font-bold">Order Now ↗</a>
              </div>
            ))}
          </div>
        </section>
      )}

      {show("rust") && (
        <section id="rust" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-12 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">Game subcategory</span>
          <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">Rust</h2>
          <p className="mt-1 mb-5 text-sm text-[var(--muted)]">
            Oxide / uMod ready.{" "}
            <Link href="/rust-hosting" className="font-bold text-[var(--ink)] hover:underline">Rust sizing &amp; wipe guide →</Link>
          </p>
          <div className="grid gap-5 sm:grid-cols-2">
            {(catalog.rustPlans as any[]).map((p) => (
              <div key={p.id} className="card-clean flex flex-col rounded-3xl p-6">
                <h3 className="text-lg font-bold">{p.name}</h3>
                <p className="mt-3 text-3xl font-extrabold">{formatPrice(p.price)}<span className="text-xs font-normal text-[var(--muted)]">/month</span></p>
                <PlanSpecs specs={[["ram", "Memory", p.ram], ["cpu", "CPU", p.cpu], ["storage", "Storage", p.storage], ["shield", "Protection", "DDoS Protection"]]} />
                <a href={orderUrl(p)} target="_blank" rel="noopener noreferrer" className="btn-lime mt-5 block rounded-xl py-2.5 text-center text-xs font-bold">Order Now ↗</a>
              </div>
            ))}
          </div>
        </section>
      )}

      {show("fps") && (
        <section id="fps" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-12 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">Game subcategory</span>
          <h2 className="mt-1 mb-5 text-2xl font-extrabold sm:text-3xl">Counter-Strike 2 &amp; Source Engine</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(catalog.fpsPlans as any[]).map((p) => (
              <div key={p.id} className="card-clean flex flex-col rounded-3xl p-6">
                <h3 className="text-lg font-bold">{p.name}</h3>
                <p className="mt-3 text-3xl font-extrabold">{formatPrice(p.price)}<span className="text-xs font-normal text-[var(--muted)]">/month</span></p>
                <PlanSpecs specs={[["ram", "Memory", p.ram], ["cpu", "CPU", p.cpu], ["storage", "Storage", p.storage], ["runtime", "Games", p.games], ["shield", "Protection", "DDoS Protection"]]} />
                <a href={orderUrl(p)} target="_blank" rel="noopener noreferrer" className="btn-lime mt-5 block rounded-xl py-2.5 text-center text-xs font-bold">Order Now ↗</a>
              </div>
            ))}
          </div>
        </section>
      )}

      {show("survival") && (
        <section id="survival" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-12 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">Game subcategory</span>
          <h2 className="mt-1 mb-5 text-2xl font-extrabold sm:text-3xl">Survival &amp; Sandbox Games</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(catalog.survivalPlans as any[]).map((p) => (
              <div key={p.id} className="card-clean flex flex-col rounded-3xl p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold">{p.name}</h3>
                  <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--muted)]">{p.region}</span>
                </div>
                <p className="mt-3 text-3xl font-extrabold">{formatPrice(p.price)}<span className="text-xs font-normal text-[var(--muted)]">/month</span></p>
                <PlanSpecs specs={[["ram", "Memory", p.ram], ["cpu", "CPU", p.cpu], ["storage", "Storage", p.storage], ["runtime", "Game", p.game], ["shield", "Protection", "DDoS Protection"]]} />
                <a href={orderUrl(p)} target="_blank" rel="noopener noreferrer" className="btn-lime mt-5 block rounded-xl py-2.5 text-center text-xs font-bold">Order Now ↗</a>
              </div>
            ))}
          </div>
        </section>
      )}

      {show("roleplay") && (
        <section id="roleplay" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-12 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">Game subcategory</span>
          <h2 className="mt-1 mb-5 text-2xl font-extrabold sm:text-3xl">FiveM &amp; Roleplay</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {(catalog.roleplayPlans as any[]).map((p) => (
              <div key={p.id} className="card-clean flex flex-col rounded-3xl p-6">
                <h3 className="text-lg font-bold">{p.name}</h3>
                <p className="mt-0.5 text-xs text-[var(--muted)]">{p.game} · {p.region}</p>
                <p className="mt-3 text-3xl font-extrabold">{formatPrice(p.price)}<span className="text-xs font-normal text-[var(--muted)]">/month</span></p>
                <PlanSpecs specs={[["ram", "Memory", p.ram], ["cpu", "CPU", p.cpu], ["storage", "Storage", p.storage], ["shield", "Protection", "DDoS Protection"]]} />
                <a href={orderUrl(p)} target="_blank" rel="noopener noreferrer" className="btn-lime mt-5 block rounded-xl py-2.5 text-center text-xs font-bold">Order Now ↗</a>
              </div>
            ))}
          </div>
        </section>
      )}

      <SoftwareLibrary />
      <CtaBanner />
    </div>
  );
}
