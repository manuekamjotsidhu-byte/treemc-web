"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { orderUrl } from "../lib/order";
import catalog from "../data/catalog.json";
import { useCurrency } from "../context/CurrencyContext";
import PlanCard from "./PlanCard";
import SectionHead from "./SectionHead";

const PLANS = catalog.vpsPlans;

const LOCATIONS = [
  { id: "India", flag: "/flags/india.png" },
  { id: "Germany", flag: "/flags/germany.png" },
  { id: "Singapore", flag: "/flags/singapore.png" },
  { id: "USA", flag: "/flags/usa.webp" },
  { id: "Canada", flag: "/flags/canada.png" },
];

const familiesIn = (location: string) => Array.from(new Set(PLANS.filter((p) => p.location === location).map((p) => p.processorFamily)));
const cpuImage = (family: string) => (family.includes("Ryzen") ? "/cpu/ryzen9.png" : family.includes("EPYC") ? "/cpu/epyc.png" : "/cpu/intel.png");

export function VpsConfigurator() {
  const { formatPrice } = useCurrency();
  const [location, setLocation] = useState("India");
  const [ram, setRam] = useState(6);
  const [cores, setCores] = useState(2);
  const [cpuChoice, setCpu] = useState("Any");
  const families = familiesIn(location);
  const cpu = families.includes(cpuChoice) ? cpuChoice : "Any";
  const match = useMemo(
    () => PLANS.filter((p) => p.location === location && (cpu === "Any" || p.processorFamily === cpu) && p.ramGB >= ram && p.vCores >= cores).sort((a, b) => a.expectedSellingPrice - b.expectedSellingPrice)[0],
    [location, cpu, ram, cores]
  );

  return (
    <div>
      <SectionHead title="Find your VPS" text="Set the least you need. We show the cheapest plan that covers it." />
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-6">
          <div>
            <label htmlFor="vps-ram" className="flex items-baseline justify-between font-medium">
              Memory <output htmlFor="vps-ram" className="text-2xl font-semibold tabular-nums">{ram} GB</output>
            </label>
            <input id="vps-ram" type="range" min={4} max={64} step={2} value={ram} onChange={(e) => setRam(Number(e.target.value))} className="mt-2 h-11 w-full" />
          </div>
          <div>
            <label htmlFor="vps-cores" className="flex items-baseline justify-between font-medium">
              vCores <output htmlFor="vps-cores" className="text-2xl font-semibold tabular-nums">{cores}</output>
            </label>
            <input id="vps-cores" type="range" min={1} max={16} step={1} value={cores} onChange={(e) => setCores(Number(e.target.value))} className="mt-2 h-11 w-full" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="font-medium">
              Location
              <select value={location} onChange={(e) => setLocation(e.target.value)} className="field mt-2 w-full font-normal">
                {LOCATIONS.map((l) => <option key={l.id}>{l.id}</option>)}
              </select>
            </label>
            <label className="font-medium">
              Processor
              <select value={cpu} onChange={(e) => setCpu(e.target.value)} className="field mt-2 w-full font-normal">
                {["Any", ...families].map((f) => <option key={f}>{f}</option>)}
              </select>
            </label>
          </div>
        </div>
        <div className="card-clean flex flex-col rounded-xl p-6 sm:p-8" aria-live="polite">
          {match ? (
            <>
              <h3 className="text-2xl font-semibold tracking-tight">{match.name}</h3>
              <p className="mt-1 text-[var(--muted)]">{match.processorFamily}, {match.location}</p>
              <p className="mt-6 text-4xl font-semibold tabular-nums tracking-tight">
                {formatPrice(match.expectedSellingPrice)}
                <span className="ml-1.5 text-base font-normal tracking-normal text-[var(--muted)]">/month</span>
              </p>
              <p className="mb-8 mt-4">{match.vCores} vCores, {match.ram} memory, {match.storage} NVMe, {match.bandwidth}</p>
              <a href={orderUrl(match)} target="_blank" rel="noopener noreferrer" aria-label={`Order ${match.name}`} className="btn btn-primary mt-auto w-full">Order now</a>
            </>
          ) : (
            <>
              <h3 className="text-2xl font-semibold tracking-tight">No listed plan is that large</h3>
              <p className="mb-8 mt-3 text-[var(--muted)]">Lower the memory or vCores, choose another country, or ask us for a custom size.</p>
              <a href={catalog.discordUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary mt-auto w-full">Ask on Discord</a>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function VpsExplorer() {
  const [location, setLocation] = useState("India");

  // /vps?country=Germany opens on that country
  useEffect(() => {
    const country = new URLSearchParams(window.location.search).get("country");
    if (LOCATIONS.some((l) => l.id === country)) setLocation(country as string);
  }, []);

  const families = familiesIn(location);
  const [familyChoice, setFamily] = useState("Intel® Xeon® Standard");
  const family = families.includes(familyChoice) ? familyChoice : families[0];
  const plans = PLANS.filter((p) => p.location === location && p.processorFamily === family);
  const models = Array.from(new Set(plans.flatMap((p) => p.cpuModels?.map((m) => m.name) ?? [])));

  return (
    <div>
      <div className="flex flex-wrap gap-x-10 gap-y-5">
        <div role="group" aria-label="Location">
          <p className="mb-2 text-sm font-medium">Location</p>
          <div className="flex flex-wrap gap-2">
            {LOCATIONS.map((l) => (
              <button key={l.id} type="button" aria-pressed={l.id === location} onClick={() => setLocation(l.id)} className="choice">
                <img src={l.flag} alt="" width={21} height={14} className="h-3.5 w-[21px] rounded-[2px] object-cover" />
                {l.id}
              </button>
            ))}
          </div>
        </div>
        <div role="group" aria-label="Processor">
          <p className="mb-2 text-sm font-medium">Processor</p>
          <div className="flex flex-wrap gap-2">
            {families.map((f) => (
              <button key={f} type="button" aria-pressed={f === family} onClick={() => setFamily(f)} className="choice">
                <img src={cpuImage(f)} alt="" width={18} height={18} className="h-[18px] w-[18px] object-contain" />
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className="mb-8 mt-4 text-sm text-[var(--muted)]">
        {models.length > 0 && <>Runs on {models.join(", ")}{models.length > 1 ? ", depending on the node" : ""}. </>}
        See the <Link href="/refund-policy" className="link">refund policy</Link> before you order.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((p) => (
          <PlanCard key={p.id} name={p.name} price={p.expectedSellingPrice} href={orderUrl(p)} specs={[["cpu", "CPU", `${p.vCores} vCores`], ["ram", "Memory", p.ram], ["storage", "Storage", `${p.storage} NVMe`], ["network", "Network", p.bandwidth]]} />
        ))}
      </div>
    </div>
  );
}
