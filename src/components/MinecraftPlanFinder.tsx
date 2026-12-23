"use client";

import React, { useMemo, useState } from "react";
import SectionHead from "./SectionHead";
import { MC_CPUS, inRegion, orderUrl } from "../lib/order";
import catalog from "../data/catalog.json";
import { useCurrency } from "../context/CurrencyContext";

type Workload = "vanilla" | "plugins" | "mods";

const WORKLOADS: { id: Workload; label: string; desc: string }[] = [
  { id: "vanilla", label: "Survival", desc: "Vanilla Java or Bedrock" },
  { id: "plugins", label: "Plugins", desc: "Paper or Purpur, ranks, economy" },
  { id: "mods", label: "Modpacks", desc: "Forge, NeoForge or Fabric" },
];

type CpuId = (typeof MC_CPUS)[keyof typeof MC_CPUS][number];
type McPlan = { id: string; name: string; price: number; ram: string; cpu: string; nvme: string; backups: number; billingUrl: string };

const FAMILIES: Record<CpuId, { tier: string; why: string; plans: McPlan[] }> = {
  xeon: { tier: "Intel® Xeon®", why: "", plans: catalog.mcBudget },
  epyc: { tier: "AMD EPYC™", why: "Middle option for plugin servers", plans: catalog.mcPerf },
  ryzen: { tier: "AMD Ryzen™ 9 9950X", why: "Best for modpacks and busy servers", plans: catalog.mcRyzen },
};

/** Heavier servers need faster cores. Dubai EPYC is sold out in billing, so it is never suggested first. */
function bestCpu(region: "India" | "Dubai", workload: Workload, players: number): CpuId {
  if (region === "Dubai") return "xeon";
  if (workload === "mods") return "ryzen";
  if (workload === "plugins") return players >= 20 ? "ryzen" : "epyc";
  return players >= 40 ? "ryzen" : "xeon";
}

function parseRamGB(ramStr: string): number {
  const m = ramStr.match(/(\d+)/);
  return m ? parseInt(m[1], 10) : 2;
}

export default function MinecraftPlanFinder({ region = "India", className = "" }: { region?: "India" | "Dubai"; className?: string }) {
  const { formatPrice } = useCurrency();
  const [players, setPlayers] = useState(10);
  const [workload, setWorkload] = useState<Workload>("vanilla");
  const [selectedRegion, setSelectedRegion] = useState<"India" | "Dubai">(region);
  const [pageRegion, setPageRegion] = useState(region);
  if (region !== pageRegion) {
    setPageRegion(region);
    setSelectedRegion(region);
  }

  const recommendedRam = useMemo(() => {
    if (workload === "vanilla") return Math.min(32, Math.max(2, Math.ceil(1.5 + players * 0.25)));
    if (workload === "plugins") return Math.min(32, Math.max(3, Math.ceil(2.5 + players * 0.4)));
    return Math.min(32, Math.max(4, Math.ceil(3.5 + players * 0.55)));
  }, [players, workload]);

  const best = bestCpu(selectedRegion, workload, players);
  const options = MC_CPUS[selectedRegion]
    .map((cpu) => {
      const plans = FAMILIES[cpu].plans.map((p) => inRegion(p, selectedRegion)).sort((a, b) => parseRamGB(a.ram) - parseRamGB(b.ram));
      return { cpu, ...FAMILIES[cpu], plan: plans.find((p) => parseRamGB(p.ram) >= recommendedRam) ?? plans[plans.length - 1] };
    })
    .sort((a, b) => Number(b.cpu === best) - Number(a.cpu === best));

  const bestRam = parseRamGB(options[0].plan.ram);

  return (
    <div className={className}>
      <SectionHead
        title="Find your Minecraft plan"
        text="Say how many people play at once and what you run. We match the memory."
        action={
          <div role="group" aria-label="Location" className="flex gap-2">
            {(["India", "Dubai"] as const).map((r) => (
              <button key={r} type="button" aria-pressed={selectedRegion === r} onClick={() => setSelectedRegion(r)} className="choice">
                <img width="21" height="14" loading="lazy" decoding="async" src={r === "India" ? "/flags/india.png" : "/flags/dubai.png"} alt="" className="h-3.5 w-[21px] rounded-[2px] object-cover" />
                {r}
              </button>
            ))}
          </div>
        }
      />

      <div className="grid gap-10 lg:grid-cols-[18rem_1fr] lg:gap-16">
        <div className="space-y-8">
          <div>
            <label htmlFor="finder-players" className="flex items-baseline justify-between font-medium">
              Players online at once
              <output htmlFor="finder-players" className="text-2xl font-semibold tabular-nums">{players}{players === 60 ? "+" : ""}</output>
            </label>
            <input id="finder-players" type="range" min={1} max={60} step={1} value={players} onChange={(e) => setPlayers(Number(e.target.value))} className="mt-3 h-11 w-full" />
          </div>

          <div role="group" aria-labelledby="finder-type">
            <p id="finder-type" className="font-medium">What you run</p>
            <div className="mt-3 grid gap-2">
              {WORKLOADS.map((w) => (
                <button key={w.id} type="button" aria-pressed={workload === w.id} onClick={() => setWorkload(w.id)} className="choice w-full !block !py-3">
                  <span className="block font-semibold text-[var(--ink)]">{w.label}</span>
                  <span className="mt-0.5 block font-normal text-[var(--muted)]">{w.desc}</span>
                </button>
              ))}
            </div>
          </div>

        </div>

        <div aria-live="polite">
          <p className="font-medium">
            You need about <span className="tabular-nums text-[var(--accent)]">{recommendedRam} GB</span> of memory
          </p>
          {/* One block per GB. Solid: what the server needs. Soft: what the best match adds on top. */}
          <div aria-hidden="true" className="mt-4 grid grid-cols-[repeat(16,minmax(0,1fr))] gap-1 sm:gap-1.5">
            {Array.from({ length: 32 }, (_, i) => (
              <span
                key={i}
                className={`aspect-square rounded-[3px] border transition-colors duration-200 ${
                  i < recommendedRam
                    ? "border-[var(--accent)] bg-[var(--accent)]"
                    : i < bestRam
                      ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                      : "border-[var(--border)] bg-[var(--surface)]"
                }`}
              />
            ))}
          </div>
          <p className="mt-3 text-sm text-[var(--muted)]">
            {bestRam > recommendedRam ? `${options[0].plan.name} has ${bestRam} GB, so ${bestRam - recommendedRam} GB is spare. ` : ""}
            This is an estimate. View distance, plugins and mods change it, and you can upgrade later.
          </p>

          <ul className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {options.map((opt) => (
              <li key={opt.cpu} data-cpu={opt.cpu} className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-4 py-5 sm:grid-cols-[1fr_auto_8rem]">
                <div>
                  <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1 text-lg font-semibold">
                    {opt.plan.name}
                    {opt.cpu === best && <span className="tag">Best match</span>}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--ink)]">{opt.tier}. {opt.cpu === "xeon" ? `Cheapest ${opt.plan.ram} plan` : opt.why}.</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">{opt.plan.ram} memory, {opt.plan.cpu}, {opt.plan.nvme}, {opt.plan.backups} {opt.plan.backups === 1 ? "backup" : "backups"}</p>
                </div>
                <p className="self-start text-right text-2xl font-semibold tabular-nums tracking-tight sm:self-center">
                  {formatPrice(opt.plan.price)}
                  <span className="block text-sm font-normal tracking-normal text-[var(--muted)]">a month</span>
                </p>
                <a href={orderUrl(opt.plan, selectedRegion)} target="_blank" rel="noopener noreferrer" aria-label={`Order ${opt.plan.name} on ${opt.tier}`} className={`btn col-span-2 sm:col-span-1 ${opt.cpu === best ? "btn-primary" : "btn-secondary"}`}>Order now</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
