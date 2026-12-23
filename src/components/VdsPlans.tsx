"use client";

import React, { useState } from "react";
import catalog from "../data/catalog.json";
import { orderUrl } from "../lib/order";
import PlanCard from "./PlanCard";

const FAMILIES = [
  { id: "xeon-vds", label: "Intel Xeon", img: "/cpu/intel.png", cpus: "Xeon E5-2673 v4 (2.30 GHz), E5-2682 v4 (2.50 GHz), Platinum 8168 (2.70 GHz) or Platinum 8269CY (2.50 GHz)" },
  { id: "epyc-vds", label: "AMD EPYC", img: "/cpu/epyc.png", cpus: "EPYC 7F72 (3.20 GHz) or 7K62 (2.60 GHz)" },
];

export default function VdsPlans() {
  const [active, setActive] = useState(FAMILIES[0].id);
  const family = FAMILIES.find((f) => f.id === active) ?? FAMILIES[0];
  return (
    <div>
      <div role="group" aria-label="Processor">
        <p className="mb-2 text-sm font-medium">Processor</p>
        <div className="flex flex-wrap gap-2">
          {FAMILIES.map((f) => (
            <button key={f.id} type="button" aria-pressed={f.id === active} onClick={() => setActive(f.id)} className="choice">
              <img src={f.img} alt="" width={18} height={18} className="h-[18px] w-[18px] object-contain" />
              {f.label}
            </button>
          ))}
        </div>
      </div>
      <p className="mb-8 mt-4 text-sm text-[var(--muted)]">These plans run on {family.cpus}, depending on the node.</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {catalog.vdsPlans.filter((p) => p.family === active).map((p) => (
          <PlanCard key={p.id} name={p.name} price={p.price} popular={Boolean((p as { popular?: boolean }).popular)} href={orderUrl(p)} specs={[["cpu", "CPU", p.vCores], ["ram", "Memory", p.ram], ["storage", "Storage", p.storage], ["network", "Network", p.bandwidth]]} />
        ))}
      </div>
    </div>
  );
}
