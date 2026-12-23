"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Check, ChevronDown } from "lucide-react";
import catalog from "../data/catalog.json";
import { MC_CPUS, inRegion, orderUrl } from "../lib/order";
import { useCurrency } from "../context/CurrencyContext";

type Choice = { value: string; label: string };
type Shown = { name: string; price: number; url: string; list: string[] };
type Row = {
  tag: string;
  more: string;
  /** location choices, then cpu choices that depend on the location */
  locations: Choice[];
  cpus: (location: string) => Choice[];
  plan: (location: string, cpu: string) => Shown;
};

const country = (s: string) => s.replace(/\s*\(.*\)\s*/, "").trim();
const cheapest = <T extends { expectedSellingPrice?: number; price?: number }>(list: T[]) =>
  list.reduce((a, b) => ((b.expectedSellingPrice ?? b.price ?? 0) < (a.expectedSellingPrice ?? a.price ?? 0) ? b : a));

function buildRows(): Row[] {
  const MC_LABEL = { xeon: "Intel® Xeon®", epyc: "AMD EPYC™", ryzen: "AMD Ryzen™ 9 9950X" } as const;
  const mcPlan = (cpu: string) => (cpu === "epyc" ? catalog.mcPerf[0] : cpu === "ryzen" ? catalog.mcRyzen[0] : catalog.mcBudget[0]);

  const minecraft: Row = {
    tag: "Minecraft",
    more: "/minecraft-hosting",
    locations: [{ value: "India", label: "India" }, { value: "Dubai", label: "Dubai" }],
    cpus: (loc) => MC_CPUS[loc as "India" | "Dubai"].map((c) => ({ value: c, label: MC_LABEL[c] })),
    plan: (loc, cpu) => {
      const region = loc as "India" | "Dubai";
      const p = inRegion(mcPlan(cpu), region) as typeof catalog.mcBudget[0];
      return { name: p.name, price: p.price, url: orderUrl(p, region), list: [`${p.ram} RAM`, p.cpu, p.nvme, `${p.backups} automated backups`, "DDoS protection"] };
    },
  };

  const vps = catalog.vpsPlans;
  const vpsCountries = [...new Set(vps.map((p) => country(p.location)))];
  const cloud: Row = {
    tag: "Cloud VPS",
    more: "/vps",
    locations: vpsCountries.map((c) => ({ value: c, label: c })),
    cpus: (loc) => [...new Set(vps.filter((p) => country(p.location) === loc).map((p) => p.processorFamily))].map((f) => ({ value: f, label: f })),
    plan: (loc, cpu) => {
      const p = cheapest(vps.filter((x) => country(x.location) === loc && x.processorFamily === cpu));
      return { name: p.name, price: p.expectedSellingPrice, url: orderUrl(p), list: [`${p.ram} ECC RAM`, `${p.vCores} vCores`, `${p.storage} NVMe SSD`, p.bandwidth, "DDoS protection"] };
    },
  };

  const vdsFamilies = [...new Map(catalog.vdsPlans.map((p) => [p.familyLabel, p.familyLabel])).keys()];
  const vds: Row = {
    tag: "India VDS",
    more: "/vds-hosting",
    locations: [{ value: "India", label: "India" }],
    cpus: () => vdsFamilies.map((f) => ({ value: f, label: f })),
    plan: (_loc, cpu) => {
      const p = cheapest(catalog.vdsPlans.filter((x) => x.familyLabel === cpu));
      return { name: p.name, price: p.price, url: orderUrl(p), list: [`${p.ram} ECC RAM`, /vcores/i.test(String(p.vCores)) ? String(p.vCores) : `${p.vCores} vCores`, `${p.storage} NVMe SSD`, p.bandwidth, "DDoS protection"] };
    },
  };

  const single = (tag: string, more: string, p: { name: string; price: number; billingUrl?: string }, list: string[]): Row => ({
    tag, more, locations: [{ value: "", label: "" }], cpus: () => [{ value: "", label: "" }],
    plan: () => ({ name: p.name, price: p.price, url: orderUrl(p), list }),
  });
  const bot = catalog.botPlans[0], web = catalog.webPlans[0], rdp = catalog.rdpPlans[0];

  return [
    minecraft,
    single("Bot Hosting", "/bot-hosting", bot, [bot.ram, bot.cpu, bot.storage, bot.runtime, "DDoS protection"]),
    single("Web Hosting", "/webhosting", web, [web.ram, web.cpu, web.storage, web.databases, web.backups]),
    cloud,
    vds,
    single("Windows RDP", "/rdp-hosting", rdp, [rdp.ram, `${rdp.vCores} vCores`, rdp.storage, rdp.bandwidth, "Full admin access"]),
  ];
}

function Pick({ label, value, choices, onChange }: { label: string; value: string; choices: Choice[]; onChange: (v: string) => void }) {
  if (choices.length < 2) return null;
  return (
    <label className="block min-w-0 flex-1 text-[11px] font-semibold text-[var(--muted)]">
      {label}
      <span className="relative mt-1 block">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full min-w-0 cursor-pointer appearance-none rounded-xl border border-[var(--border)] bg-transparent py-2 pl-3 pr-8 text-sm font-semibold text-[var(--ink)] outline-none transition hover:border-slate-900/30 focus:border-slate-900 dark:hover:border-white/30 dark:focus:border-[var(--lime)]"
        >
          {choices.map((c) => (
            <option key={c.value} value={c.value} className="text-slate-900">{c.label}</option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 opacity-60" />
      </span>
    </label>
  );
}

function PlanRow({ row, first }: { row: Row; first: boolean }) {
  const { formatPrice } = useCurrency();
  const [loc, setLoc] = useState(row.locations[0].value);
  const [cpuPick, setCpuPick] = useState(row.cpus(row.locations[0].value)[0].value);
  const cpus = row.cpus(loc);
  const cpu = cpus.some((c) => c.value === cpuPick) ? cpuPick : cpus[0].value; // keep the CPU if this location has it
  const shown = row.plan(loc, cpu);
  const hasChoice = row.locations.length > 1 || cpus.length > 1;

  return (
    <div className={`grid items-center gap-4 p-5 md:grid-cols-[1.35fr_1.2fr_9rem_8rem] ${first ? "" : "border-t border-[var(--border)]"}`}>
      <div className="min-w-0">
        <Link href={row.more} className="rounded-md bg-slate-900/[0.06] px-2 py-0.5 text-[11px] font-semibold hover:underline dark:bg-white/10">{row.tag}</Link>
        <h3 className="mt-1.5 text-base font-semibold">{shown.name}</h3>
        {hasChoice && (
          <div className="mt-3 flex max-w-sm gap-2">
            <Pick label="Location" value={loc} choices={row.locations} onChange={setLoc} />
            <Pick label="CPU" value={cpu} choices={cpus} onChange={setCpuPick} />
          </div>
        )}
      </div>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--muted)]">
        {shown.list.map((t) => (<li key={t} className="inline-flex items-center gap-1.5"><Check className="h-3 w-3" /> {t}</li>))}
      </ul>
      <p className="text-2xl font-semibold tracking-tight">{formatPrice(shown.price)}<span className="text-xs font-normal text-[var(--muted)]"> /month</span></p>
      <a href={shown.url} target="_blank" rel="noopener noreferrer" className={`rounded-xl px-5 py-2.5 text-center text-sm font-bold ${first ? "btn-lime" : "bg-slate-900/[0.06] transition hover:bg-slate-900/10 dark:bg-white/10"}`}>Order now</a>
    </div>
  );
}

export default function EntryPlans() {
  const rows = useMemo(buildRows, []);
  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]">
      {rows.map((r, i) => (<PlanRow key={r.tag} row={r} first={i === 0} />))}
    </div>
  );
}
