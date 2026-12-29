"use client";

import React, { useMemo, useState } from "react";
import SlidingTabs from "./SlidingTabs";

export interface SelectablePlan {
  id: string;
  country?: string;
  location?: string;
  cpuModel?: string;
}

const COUNTRY_META: Record<string, { label: string; flag?: string }> = {
  India: { label: "India (Noida / Delhi)", flag: "/flags/india.png" },
  Dubai: { label: "Dubai (UAE)", flag: "/flags/dubai.png" },
  USA: { label: "USA", flag: "/flags/usa.webp" },
};

const CPU_ICON = (cpu: string): string | null => {
  const c = cpu.toLowerCase();
  if (c.includes("ryzen")) return "/cpu/ryzen9.png";
  if (c.includes("epyc") && !c.includes("intel")) return "/cpu/epyc.png";
  if (c.includes("intel") && !c.includes("epyc")) return "/cpu/intel.png";
  return null;
};

const CPU_LABEL = (cpu: string): string => {
  if (cpu === "Intel Xeon") return "Intel® Xeon®";
  if (cpu === "AMD EPYC") return "AMD EPYC™";
  if (cpu === "Ryzen 9 9950X") return "Ryzen 9 9950X";
  if (cpu === "AMD Ryzen") return "AMD Ryzen™";
  return cpu;
};

export function inferCountry(plan: SelectablePlan): string {
  if (plan.country) return plan.country;
  const loc = plan.location || "";
  if (loc.includes("India")) return "India";
  if (loc.includes("Dubai")) return "Dubai";
  if (loc.includes("USA")) return "USA";
  return loc || "India";
}

export function formatCpuSpec(cpu: string, cpuModel?: string): string {
  if (!cpuModel || cpu.toLowerCase().includes(cpuModel.toLowerCase())) return cpu;
  return `${cpu} · ${cpuModel}`;
}

export default function PlanSelectorGrid<T extends SelectablePlan>({
  plans,
  gridClassName = "grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
  renderCard,
}: {
  plans: T[];
  gridClassName?: string;
  renderCard: (plan: T) => React.ReactNode;
}) {
  const countries = useMemo(() => {
    const order = ["India", "Dubai", "USA"];
    const unique = Array.from(new Set(plans.map(inferCountry)));
    return unique.sort((a, b) => {
      const ia = order.indexOf(a);
      const ib = order.indexOf(b);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
  }, [plans]);

  const [country, setCountry] = useState<string>(() => countries[0] || "India");
  const activeCountry = countries.includes(country) ? country : countries[0] || "India";

  const countryPlans = useMemo(
    () => plans.filter((p) => inferCountry(p) === activeCountry),
    [plans, activeCountry]
  );

  const cpus = useMemo(() => {
    const order = ["Intel Xeon", "AMD EPYC", "Ryzen 9 9950X", "AMD Ryzen", "Intel Xeon / AMD EPYC"];
    const unique = Array.from(new Set(countryPlans.map((p) => p.cpuModel || "Standard")));
    return unique.sort((a, b) => {
      const ia = order.indexOf(a);
      const ib = order.indexOf(b);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
  }, [countryPlans]);

  const [cpu, setCpu] = useState<string>(() => cpus[0] || "");
  const activeCpu = cpus.includes(cpu) ? cpu : cpus[0] || "";

  const filtered = useMemo(
    () => countryPlans.filter((p) => (p.cpuModel || "Standard") === activeCpu),
    [countryPlans, activeCpu]
  );

  return (
    <div>
      <div className="mb-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <SlidingTabs
          label="Select location"
          tabs={countries.map((c) => ({ id: c, label: COUNTRY_META[c]?.label ?? c, flag: COUNTRY_META[c]?.flag }))}
          active={activeCountry}
          onChange={(c) => {
            setCountry(c);
            const nextCpus = Array.from(
              new Set(plans.filter((p) => inferCountry(p) === c).map((p) => p.cpuModel || "Standard"))
            );
            if (!nextCpus.includes(activeCpu) && nextCpus[0]) setCpu(nextCpus[0]);
          }}
          className="card-clean inline-flex flex-wrap justify-center rounded-2xl p-1"
          tabClass="min-h-[44px] rounded-xl px-4 py-2"
          activeText="text-white dark:text-slate-950"
          idleClass="text-[var(--muted)] hover:text-[var(--ink)]"
          markerClass="rounded-xl bg-slate-900 dark:bg-white"
        />

        {countryPlans.some((p) => p.cpuModel) && (
          <SlidingTabs
            label="Select CPU model"
            tabs={cpus.map((m) => ({ id: m, label: CPU_LABEL(m), icon: CPU_ICON(m) || undefined }))}
            active={activeCpu}
            onChange={setCpu}
            className="card-clean inline-flex flex-wrap justify-center rounded-2xl p-1"
            tabClass="min-h-[44px] rounded-xl px-4 py-2"
            activeText="text-[var(--lime-ink)]"
            idleClass="text-[var(--muted)] hover:text-[var(--ink)]"
            markerClass="rounded-xl bg-[var(--lime)]"
          />
        )}
      </div>

      <div key={`${activeCountry}-${activeCpu}`} className={`swap-kids ${gridClassName}`}>{filtered.map(renderCard)}</div>
    </div>
  );
}
