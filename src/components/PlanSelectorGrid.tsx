"use client";

import React, { useMemo, useState } from "react";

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
        <div className="card-clean inline-flex flex-wrap justify-center rounded-2xl p-1" role="group" aria-label="Select location">
          {countries.map((c) => {
            const meta = COUNTRY_META[c] || { label: c };
            const active = activeCountry === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setCountry(c);
                  const nextCpus = Array.from(
                    new Set(plans.filter((p) => inferCountry(p) === c).map((p) => p.cpuModel || "Standard"))
                  );
                  if (!nextCpus.includes(activeCpu) && nextCpus[0]) setCpu(nextCpus[0]);
                }}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  active ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950" : "text-[var(--muted)]"
                }`}
              >
                {meta.flag && (
                  <img width="24" height="16" loading="lazy" decoding="async" src={meta.flag} alt={c} className="h-4 w-6 rounded object-cover" />
                )}
                {meta.label}
              </button>
            );
          })}
        </div>

        {countryPlans.some((p) => p.cpuModel) && (
        <div className="card-clean inline-flex flex-wrap justify-center rounded-2xl p-1" role="group" aria-label="Select CPU model">
          {cpus.map((m) => {
            const icon = CPU_ICON(m);
            const active = activeCpu === m;
            return (
              <button
                key={m}
                type="button"
                aria-pressed={active}
                onClick={() => setCpu(m)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  active ? "btn-lime" : "text-[var(--muted)]"
                }`}
              >
                {icon && (
                  <img width="16" height="16" loading="lazy" decoding="async" src={icon} alt={m} className="h-4 w-4 rounded-sm object-contain" />
                )}
                {CPU_LABEL(m)}
              </button>
            );
          })}
        </div>
        )}
      </div>

      <div className={gridClassName}>{filtered.map(renderCard)}</div>
    </div>
  );
}
