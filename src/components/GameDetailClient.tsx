"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import type { GameEntry } from "../data/games";
import catalog from "../data/catalog.json";
import { useCurrency } from "../context/CurrencyContext";
import PlanSpecs from "./PlanSpecs";
import PlanSelectorGrid, { formatCpuSpec } from "./PlanSelectorGrid";
import { CtaBanner } from "./ServiceDetails";
import { MC_CPUS, inRegion, orderUrl } from "../lib/order";

export default function GameDetailClient({ game }: { game: GameEntry }) {
  const { formatPrice } = useCurrency();
  const [mcRegion, setMcRegion] = useState<"India" | "Dubai">("India");
  const [mcCpu, setMcCpu] = useState<"xeon" | "epyc" | "ryzen">("xeon");

  const isMc = game.id === "minecraft";
  const mcPlans = isMc
    ? (mcCpu === "xeon" ? catalog.mcBudget : mcCpu === "epyc" ? catalog.mcPerf : catalog.mcRyzen).map((p) => inRegion(p, mcRegion))
    : [];
  const isPhoto = game.img.endsWith(".jpg") || game.img.endsWith(".webp");

  return (
    <div>
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <Link
          href="/game-hosting"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--muted)] hover:text-[var(--ink)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Game Catalog
        </Link>

        <div className="card-clean mt-4 grid gap-6 overflow-hidden rounded-3xl p-6 md:grid-cols-[260px_1fr] md:items-center">
          <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-900/70 md:h-48">
            <img
              width={460}
              height={215}
              src={game.img}
              alt={`${game.name} server hosting`}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className={`h-full w-full ${isPhoto ? "object-cover" : "object-contain p-6"}`}
            />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-blue-600/10 px-3 py-0.5 text-[11px] font-bold text-blue-600 dark:text-blue-400">
                {game.typeLabel}
              </span>
              <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--muted)]">
                {game.platforms.join(" · ")}
              </span>
            </div>
            <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">{game.name} Hosting</h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">{game.longDesc}</p>

            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {game.features.map((f) => (
                <div key={f} className="flex items-center gap-2 text-xs font-medium text-[var(--ink)]">
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  <span>{f}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">Starting at </span>
                <span className="text-xl font-extrabold text-[var(--ink)]">{formatPrice(game.startingPrice)}</span>
                <span className="text-xs text-[var(--muted)]">/mo</span>
              </div>
              <Link
                href={`/guides/${game.guideSlug}`}
                className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline dark:text-blue-400"
              >
                Setup guide <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Dedicated Plans Section for This Game */}
      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold">{game.name} Server Plans</h2>
            <p className="mt-1 text-xs text-[var(--muted)]">Instant deployment on Pterodactyl Panel · Save up to 15% on annual billing.</p>
          </div>

          {isMc && (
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
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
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
          )}
        </div>

        {isMc ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {mcPlans.map((p: any) => (
              <div key={p.id} className="card-clean flex flex-col rounded-3xl p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold">{p.name}</h3>
                  <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--muted)]">{mcRegion}</span>
                </div>
                <p className="mt-0.5 text-xs text-[var(--muted)]">Java &amp; Bedrock</p>
                <p className="mt-3 text-3xl font-extrabold">{formatPrice(p.price)}<span className="text-xs font-normal text-[var(--muted)]">/month</span></p>
                <PlanSpecs specs={[["location", "Location", mcCpu === "ryzen" ? "Delhi, India" : mcRegion === "India" ? (mcCpu === "epyc" ? "Delhi, India" : "Noida, India") : "Dubai, UAE"], ["ram", "Memory", p.ram], ["cpu", "CPU", `${p.cpu} · ${mcCpu === "xeon" ? "Intel Xeon" : mcCpu === "epyc" ? "AMD EPYC" : "Ryzen 9 9950X"}`], ["storage", "Storage", p.nvme], ["shield", "Backups", `${p.backups} Backups`]]} />
                <a href={orderUrl(p, mcRegion)} target="_blank" rel="noopener noreferrer" className="btn-lime mt-5 block rounded-xl py-2.5 text-center text-xs font-bold">Order Now ↗</a>
              </div>
            ))}
          </div>
        ) : (
          <PlanSelectorGrid
            plans={game.plans}
            gridClassName={`grid gap-5 sm:grid-cols-2 ${game.plans.length >= 3 ? "lg:grid-cols-3" : ""}`}
            renderCard={(p) => (
              <div key={p.id} className="card-clean flex flex-col rounded-3xl p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold">{p.name}</h3>
                  <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--muted)]">{p.location || p.badge}</span>
                </div>
                <p className="mt-0.5 text-xs text-[var(--muted)]">{p.subtitle}</p>
                <p className="mt-3 text-3xl font-extrabold">{formatPrice(p.price)}<span className="text-xs font-normal text-[var(--muted)]">/month</span></p>
                <PlanSpecs specs={[["location", "Location", p.location || p.badge], ["ram", "Memory", p.ram], ["cpu", "CPU", formatCpuSpec(p.cpu, p.cpuModel)], ["storage", "Storage", p.storage], ["shield", "Protection", "DDoS Protection"]]} />
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-lime mt-5 block rounded-xl py-2.5 text-center text-xs font-bold">Order Now ↗</a>
              </div>
            )}
          />
        )}
      </section>

      <CtaBanner />
    </div>
  );
}
