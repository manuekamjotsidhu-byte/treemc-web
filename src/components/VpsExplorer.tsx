"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, Cpu, HardDrive, Network, ShieldCheck } from "lucide-react";
import PlanSpecs from "./PlanSpecs";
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


const SEG_BOX = "grid gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] p-1";
const segBtn = (active: boolean, lime = false) =>
  `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[5px] px-2 py-2.5 text-[13px] font-semibold transition sm:px-4 sm:text-sm ${
    active ? (lime ? "btn-lime" : "bg-slate-900 text-white dark:bg-white dark:text-slate-950") : "text-[var(--muted)] hover:text-[var(--ink)]"
  }`;
const cpuIcon = (fam: string) => (fam.includes("Ryzen") ? "/cpu/ryzen9.png" : fam.includes("EPYC") ? "/cpu/epyc.png" : "/cpu/intel.png");

function LocationPicker({ value, onChange, id = "vps-location" }: { value: string; onChange: (v: string) => void; id?: string }) {
  const current = LOCATIONS.find((l) => l.id === value) ?? LOCATIONS[0];
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">Location</label>
      <div className="relative rounded-md border border-[var(--border)] bg-[var(--surface)] transition focus-within:border-[var(--accent)] hover:border-[var(--muted)]">
        <img width="24" height="16" loading="lazy" decoding="async" src={current.flag} alt="" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-6 -translate-y-1/2 rounded object-cover" />
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full cursor-pointer appearance-none bg-transparent py-3 pl-12 pr-10 text-sm font-semibold text-[var(--ink)] outline-none focus-visible:outline-none"
        >
          {LOCATIONS.map((l) => (
            <option key={l.id} value={l.id} className="bg-[var(--surface)] text-[var(--ink)]">
              {l.label}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
      </div>
    </div>
  );
}

function ProcessorPicker({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">Processor</p>
      <div className={`${SEG_BOX} grid-cols-1 sm:w-fit sm:grid-flow-col sm:auto-cols-fr sm:grid-cols-none`} role="radiogroup" aria-label="Processor family">
        {options.map((fam) => (
          <button key={fam} type="button" role="radio" aria-checked={value === fam} onClick={() => onChange(fam)} className={segBtn(value === fam, true)}>
            {!fam.startsWith("All") && <img width="16" height="16" loading="lazy" decoding="async" src={cpuIcon(fam)} alt="" className="h-4 w-4 rounded-sm object-contain" />}
            {fam}
          </button>
        ))}
      </div>
    </div>
  );
}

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


  return (
    <div className="rv card-clean rounded-3xl p-6 sm:p-8">
      <div className="mb-6">
        <span className="kicker">Configurator</span>
        <h2 className="mt-1 text-2xl font-extrabold">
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

          <LocationPicker id="calc-location" value={calcLoc} onChange={setCalcLoc} />
          <ProcessorPicker options={calcAvailableCpus} value={activeCalcCpu} onChange={setCalcCpu} />
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 lg:col-span-5">
          {calcMatch ? (
            <div>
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

          <a href={orderUrl(calcMatch as any)} target="_blank" rel="noopener noreferrer" className="btn-lime mt-6 block w-full rounded-xl py-3 text-center text-sm font-bold">
            Order Now ↗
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


  return (
    <div className="space-y-16">
      <div>
        <div className="mb-6 grid gap-5 md:grid-cols-[minmax(0,20rem)_1fr] md:items-end">
          <LocationPicker value={location} onChange={setLocation} />
          <ProcessorPicker options={availableFamilies} value={activeFamily} onChange={setSelectedFamily} />
        </div>

        {familyCpuModels.length > 1 && (
          <div className="mb-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-[var(--border)] py-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
              CPUs in {location} · {activeFamily}
            </span>
            <div className="flex flex-wrap gap-2">
              {familyCpuModels.map((name) => (
                <span key={name} className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs font-semibold">
                  {name}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visiblePlans.map((plan) => (
            <div key={plan.id} className="rv card-clean flex flex-col justify-between rounded-3xl p-6 transition hover:-translate-y-0.5">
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
                className="btn-lime mt-5 block w-full rounded-xl py-2.5 text-center text-xs font-bold transition"
              >
                Order Now ↗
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
