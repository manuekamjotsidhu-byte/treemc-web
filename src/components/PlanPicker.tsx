"use client";

import React, { useEffect, useMemo, useState } from "react";
import { orderUrl } from "../lib/order";
import PlanCard from "./PlanCard";
import type { Spec } from "./PlanSpecs";

export interface PickerPlan {
  id: string;
  name: string;
  price: number;
  ram: string;
  cpu: string;
  storage: string;
  cpuModel?: string;
  country?: string;
  location?: string;
  backups?: number | string;
  databases?: string;
  /** second line on the card, such as the game */
  sub?: string;
  popular?: boolean;
  url?: string;
  billingUrl?: string;
}

const COUNTRIES = ["India", "Dubai", "USA"];
const FLAGS: Record<string, string> = { India: "/flags/india.png", Dubai: "/flags/dubai.png", USA: "/flags/usa.webp" };
const CPUS = ["Intel Xeon", "AMD EPYC", "Ryzen 9 9950X", "AMD Ryzen", "Intel Xeon / AMD EPYC"];
const cpuIcon = (cpu: string) => (cpu.includes("Ryzen") ? "/cpu/ryzen9.png" : cpu.includes("/") ? null : cpu.includes("EPYC") ? "/cpu/epyc.png" : "/cpu/intel.png");

const countryOf = (p: PickerPlan) => p.country ?? p.location ?? "India";
const cpuOf = (p: PickerPlan) => p.cpuModel ?? "Standard";
const unique = (values: string[], order: string[]) => Array.from(new Set(values)).sort((a, b) => ((order.indexOf(a) + 100) % 100) - ((order.indexOf(b) + 100) % 100));
/** Billing names repeat the country and processor in brackets; the buttons above already say it. */
export const shortName = (name: string) => name.replace(/\s*\([^)]*\)$/, "");
const count = (v: number | string) => String(v).replace(/\s*(backups?|databases?)/i, "");

/** Location and processor choice, then the matching plans. A page can be opened with ?cpu=ryzen or ?country=Dubai. */
export default function PlanPicker({ plans }: { plans: PickerPlan[] }) {
  const countries = useMemo(() => unique(plans.map(countryOf), COUNTRIES), [plans]);
  const [countryChoice, setCountry] = useState("India");
  const country = countries.includes(countryChoice) ? countryChoice : countries[0];
  const inCountry = useMemo(() => plans.filter((p) => countryOf(p) === country), [plans, country]);
  const cpus = useMemo(() => unique(inCountry.map(cpuOf), CPUS), [inCountry]);
  const [cpuChoice, setCpu] = useState("");
  const cpu = cpus.includes(cpuChoice) ? cpuChoice : cpus[0];
  const shown = inCountry.filter((p) => cpuOf(p) === cpu);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const country = params.get("country");
    if (country) setCountry(country);
    const wanted = params.get("cpu")?.toLowerCase();
    const match = wanted && plans.map(cpuOf).find((c) => c.toLowerCase().includes(wanted));
    if (match) setCpu(match);
  }, [plans]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-x-10 gap-y-5">
        <div role="group" aria-label="Location">
          <p className="mb-2 text-sm font-medium">Location</p>
          <div className="flex flex-wrap gap-2">
            {countries.map((c) => (
              <button key={c} type="button" aria-pressed={c === country} onClick={() => setCountry(c)} className="choice">
                {FLAGS[c] && <img src={FLAGS[c]} alt="" width={21} height={14} className="h-3.5 w-[21px] rounded-[2px] object-cover" />}
                {c}
              </button>
            ))}
          </div>
        </div>
        <div role="group" aria-label="Processor">
          <p className="mb-2 text-sm font-medium">Processor</p>
          <div className="flex flex-wrap gap-2">
            {cpus.map((c) => {
              const icon = cpuIcon(c);
              return (
                <button key={c} type="button" aria-pressed={c === cpu} onClick={() => setCpu(c)} className="choice">
                  {icon && <img src={icon} alt="" width={18} height={18} className="h-[18px] w-[18px] object-contain" />}
                  {c}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((p) => {
          const specs: Spec[] = [["ram", "Memory", p.ram.replace(/ RAM$/, "")], ["cpu", "CPU", p.cpu], ["storage", "Storage", p.storage]];
          if (p.databases) specs.push(["database", "Databases", count(p.databases)]);
          if (p.backups !== undefined) specs.push(["backup", "Backups", count(p.backups)]);
          return <PlanCard key={p.id} name={shortName(p.name)} sub={p.sub} price={p.price} popular={p.popular} href={p.url ?? orderUrl(p as any)} specs={specs} />;
        })}
      </div>
    </div>
  );
}
