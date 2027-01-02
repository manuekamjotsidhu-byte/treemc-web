"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Check, Cpu, HardDrive, Network, ShieldCheck } from "lucide-react";
import PlanSpecs from "./PlanSpecs";
import CpuModels from "./CpuModels";
import SlidingTabs from "./SlidingTabs";
import { orderUrl } from "../lib/order";
import catalog from "../data/catalog.json";
import { useCurrency } from "../context/CurrencyContext";

interface VpsPlan {
  id: string;
  name: string;
  category: string;
  location: string;
  processorFamily: string;
  cpuModels: { id: string; name: string }[];
  vCores: number;
  ram: string;
  ramGB: number;
  storage: string;
  storageType: string;
  memoryType: string;
  bandwidth: string;
  protection: string;
  expectedSellingPrice: number;
}

// Plans can carry a city, e.g. "India (Noida)"; match them to the country entry
const inLocation = (planLocation: string, id: string) => planLocation === id || planLocation.startsWith(id + " (");

const LOCATIONS = [
  { id: "India", label: "India (Noida / Delhi)", flag: "/flags/india.png" },
  { id: "Germany", label: "Germany (Frankfurt)", flag: "/flags/germany.png" },
  { id: "Singapore", label: "Singapore", flag: "/flags/singapore.png" },
  { id: "USA", label: "USA", flag: "/flags/usa.webp" },
  { id: "Canada", label: "Canada", flag: "/flags/canada.png" },
];

export function VpsConfigurator() {
  const { formatPrice } = useCurrency();
  const plans = catalog.vpsPlans as VpsPlan[];

  const [calcLoc, setCalcLoc] = useState("India");
  const [calcRam, setCalcRam] = useState(6);
  const [calcCores, setCalcCores] = useState(2);
  const calcAvailableCpus = useMemo(() => {
    const fams = Array.from(new Set(plans.filter((p) => inLocation(p.location, calcLoc)).map((p) => p.processorFamily)));
    return ["All CPUs", ...fams];
  }, [plans, calcLoc]);
  const [calcCpu, setCalcCpu] = useState("All CPUs");
  const activeCalcCpu = calcAvailableCpus.includes(calcCpu) ? calcCpu : "All CPUs";

  const calcMatch = useMemo(() => {
    return plans
      .filter(
        (p) =>
          inLocation(p.location, calcLoc) &&
          (activeCalcCpu === "All CPUs" || p.processorFamily === activeCalcCpu) &&
          p.ramGB >= calcRam &&
          p.vCores >= calcCores
      )
      .sort((a, b) => a.expectedSellingPrice - b.expectedSellingPrice)[0];
  }, [plans, calcLoc, activeCalcCpu, calcRam, calcCores]);

  const calcFlag = LOCATIONS.find((l) => l.id === calcLoc)?.flag || "/flags/india.png";

  return (
    <div className="rv card-clean rounded-3xl p-6 sm:p-8">
      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-lime-700 dark:text-[var(--lime)]">Configurator</span>
        <h2 className="mt-1 text-2xl font-semibold">
          Find your <span className="serif-it text-3xl">VPS</span>
        </h2>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div>
            <div className="mb-1.5 flex justify-between text-sm font-medium">
              <span className="text-[var(--muted)]">RAM</span>
              <span className="font-bold">{calcRam} GB</span>
            </div>
            <input type="range" min={4} max={64} step={2} value={calcRam} onChange={(e) => setCalcRam(Number(e.target.value))} className="w-full accent-slate-900 dark:accent-lime-400" />
          </div>

          <div>
            <div className="mb-1.5 flex justify-between text-sm font-medium">
              <span className="text-[var(--muted)]">CPU vCores</span>
              <span className="font-bold">{calcCores}</span>
            </div>
            <input type="range" min={1} max={16} step={1} value={calcCores} onChange={(e) => setCalcCores(Number(e.target.value))} className="w-full accent-slate-900 dark:accent-lime-400" />
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-[var(--muted)]">Location</label>
            <div className="rv card-clean flex items-center gap-3 rounded-2xl px-3.5 py-2.5">
              <img width="24" height="16" loading="lazy" decoding="async" src={calcFlag} alt={`${calcLoc} flag`} className="h-4 w-6 rounded object-cover shrink-0" />
              <select
                aria-label="Calculator VPS location"
                value={calcLoc}
                onChange={(e) => setCalcLoc(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold outline-none cursor-pointer"
              >
                {LOCATIONS.map((l) => (
                  <option key={l.id} value={l.id} className="bg-[var(--surface)] text-[var(--ink)]">
                    {l.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-[var(--muted)]">Processor</label>
            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
              {calcAvailableCpus.map((c) => {
                const active = c === activeCalcCpu;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCalcCpu(c)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                      active
                        ? "btn-lime shadow-sm"
                        : "border border-[var(--border)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {c}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 lg:col-span-5">
          {calcMatch ? (
            <div key={calcMatch.id} className="swap-in">
              <p className="text-xs font-semibold text-[var(--muted)]">{calcMatch.location} · {calcMatch.processorFamily}</p>
              <h3 className="mt-1 text-2xl font-extrabold">{calcMatch.name}</h3>
              <p className="mt-2 text-sm text-[var(--muted)]">{calcMatch.vCores} vCores · {calcMatch.ram} · {calcMatch.storage}</p>
              <div className="mt-5 text-3xl font-extrabold">
                {formatPrice(calcMatch.expectedSellingPrice)}
                <span className="text-sm font-normal text-[var(--muted)]">/month</span>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-xs font-semibold text-[var(--muted)]">{calcLoc}</p>
              <h3 className="mt-1 text-2xl font-extrabold">Custom Plan</h3>
              <p className="mt-2 text-sm text-[var(--muted)]">Contact us on Discord for custom sizing.</p>
            </div>
          )}

          <a href={orderUrl(calcMatch as any)} target="_blank" rel="noopener noreferrer" className="btn btn-lime mt-6 w-full">
            Order now
          </a>
        </div>
      </div>
    </div>
  );
}

export default function VpsExplorer() {
  const { formatPrice } = useCurrency();
  const plans = catalog.vpsPlans as VpsPlan[];

  const [location, setLocation] = useState("India");
  const [swapped, setSwapped] = useState(false);
  const availableFamilies = useMemo(() => {
    return Array.from(new Set(plans.filter((p) => inLocation(p.location, location)).map((p) => p.processorFamily)));
  }, [plans, location]);

  const [selectedFamily, setSelectedFamily] = useState("Intel® Xeon® Standard");
  const activeFamily = availableFamilies.includes(selectedFamily) ? selectedFamily : availableFamilies[0];

  const visiblePlans = useMemo(
    () => plans.filter((p) => inLocation(p.location, location) && p.processorFamily === activeFamily),
    [plans, location, activeFamily]
  );

  const familyCpuModels = useMemo(() => {
    const map = new Map<string, string>();
    visiblePlans.forEach((p) => {
      p.cpuModels?.forEach((m) => map.set(m.id, m.name));
    });
    return Array.from(map.values());
  }, [visiblePlans]);

  const activeFlag = LOCATIONS.find((l) => l.id === location)?.flag || "/flags/india.png";

  return (
    <div className="space-y-16">
      <div>
        <div className="rv card-clean mx-auto mb-6 flex max-w-sm items-center gap-3 rounded-2xl px-4 py-2.5 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#4d7c0f] dark:focus-within:outline-[var(--lime)]">
          <img width="24" height="16" loading="lazy" decoding="async" src={activeFlag} alt={`${location} flag`} className="h-4 w-6 rounded object-cover shrink-0" />
          <select
            aria-label="Select VPS location"
            value={location}
            onChange={(e) => { setLocation(e.target.value); setSwapped(true); }}
            className="w-full bg-transparent text-sm font-semibold cursor-pointer !outline-none"
          >
            {LOCATIONS.map((l) => (
              <option key={l.id} value={l.id} className="bg-[var(--surface)] text-[var(--ink)]">
                {l.label}
              </option>
            ))}
          </select>
        </div>

        <SlidingTabs
          label="Processor family"
          tabs={availableFamilies.map((fam) => ({ id: fam, label: fam, icon: fam.includes("Ryzen") ? "/cpu/ryzen9.png" : fam.includes("EPYC") ? "/cpu/epyc.png" : "/cpu/intel.png" }))}
          active={activeFamily}
          onChange={(fam) => { setSelectedFamily(fam); setSwapped(true); }}
          className="mb-8 flex flex-wrap items-center justify-center gap-2"
          tabClass="rounded-full border px-4 py-2"
          activeText="border-transparent text-white dark:text-slate-950"
          idleClass="border-[var(--border)] text-[var(--muted)] hover:text-[var(--ink)]"
          markerClass="rounded-full bg-slate-900 dark:bg-white"
        />

        {familyCpuModels.length > 1 && (
          <CpuModels key={`${location}-${activeFamily}`} title={`Processors in the ${activeFamily} plans in ${location}`} models={familyCpuModels} note={location === "India" ? "Pick your model at checkout. Every model costs the same." : undefined} />
        )}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visiblePlans.map((plan, i) => (
            <div key={plan.id} style={{ "--d": `${i * 40}ms` } as React.CSSProperties} className={`${swapped ? "swap-in" : "rv"} card-clean card-lift flex flex-col justify-between rounded-3xl p-6`}>
              <div>
                <h3 className="text-base font-bold">{plan.name}</h3>
                <p className="mt-1 text-xs text-[var(--muted)]">{plan.location} · {plan.processorFamily}</p>

                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold tracking-tight">{formatPrice(plan.expectedSellingPrice)}</span>
                  <span className="text-xs text-[var(--muted)]">/month</span>
                </div>

                <PlanSpecs specs={[["cpu", "CPU", `${plan.vCores} vCores`], ["ram", "Memory", `${plan.ram} ${plan.memoryType.replace(" RAM", "")}`], ["storage", "Storage", `${plan.storage} NVMe`], ["network", "Network", plan.bandwidth], ["shield", "Protection", plan.protection]]} />
              </div>

              <a
                href={orderUrl(plan as any)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-lime mt-5 w-full"
              >
                Order now
              </a>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-[var(--muted)]">
          Check the{" "}
          <Link href="/refund-policy" className="font-semibold text-[var(--ink)] underline">
            refund policy
          </Link>{" "}
          for eligibility.
        </p>
      </div>

      {/* Find Your VPS Configurator */}
      <VpsConfigurator />
    </div>
  );
}
