"use client";

import { ServicePageExtras } from "../../src/components/ServicePageExtras";

import React, { useState } from "react";
import { Check, Cpu, HardDrive, Network } from "lucide-react";
import PlanSpecs from "../../src/components/PlanSpecs";
import CpuModels from "../../src/components/CpuModels";
import SlidingTabs from "../../src/components/SlidingTabs";
import { INDIA_XEON_CPUS } from "../../src/lib/cpus";
import { orderUrl } from "../../src/lib/order";
import catalog from "../../src/data/catalog.json";
import { useCurrency } from "../../src/context/CurrencyContext";
import { ComparisonMatrix, CtaBanner, InfrastructureGrid } from "../../src/components/ServiceDetails";
import ServiceHeroBanner from "../../src/components/ServiceHeroBanner";

const VDS_CPUS = {
  "xeon-vds": INDIA_XEON_CPUS,
  "epyc-vds": ["AMD EPYC™ 7F72 (3.20 GHz) (Delhi)", "AMD EPYC™ 7K62 (2.60 GHz) (Noida)"],
};
const TABS = [
  { id: "xeon-vds", label: "Intel® Xeon® VDS", icon: "/cpu/intel.png" },
  { id: "epyc-vds", label: "AMD EPYC™ VDS", icon: "/cpu/epyc.png" },
];

export default function VdsHostingPage() {
  const { formatPrice } = useCurrency();
  const [family, setFamily] = useState<"xeon-vds" | "epyc-vds">("xeon-vds");
  const [swapped, setSwapped] = useState(false);
  const filtered = catalog.vdsPlans.filter((p: any) => p.family === family);

  return (
    <div>
      <ServiceHeroBanner
        badge="100% Dedicated CPU Slices · India"
        title={<>India <span className="serif-it font-normal">Virtual Dedicated</span> Servers</>}
        subtitle="Dedicated Intel® Xeon® & AMD EPYC™ CPU cores with ECC RAM and Enterprise NVMe in Noida & Delhi."
        image="/images/vps.webp"
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">

      <div className="rv mb-8 flex justify-center">
        <SlidingTabs
          label="Processor family"
          tabs={TABS}
          active={family}
          onChange={(id) => { setFamily(id as typeof family); setSwapped(true); }}
          className="card-clean inline-flex rounded-2xl p-1"
          tabClass="rounded-xl px-4 py-2"
          activeText="text-[var(--lime-ink)]"
          idleClass="text-[var(--muted)] hover:text-[var(--ink)]"
          markerClass="rounded-xl bg-[var(--lime)]"
        />
      </div>

      <CpuModels key={`cpu-${family}`} title={`Processors in the ${family === "xeon-vds" ? "Intel® Xeon®" : "AMD EPYC™"} VDS plans in India`} models={VDS_CPUS[family]} note="Pick your model at checkout. Every model costs the same." />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p: any, i: number) => (
          <div key={p.id} style={{ "--d": `${i * 45}ms` } as React.CSSProperties} className={`${swapped ? "swap-in" : "rv"} card-clean card-lift flex flex-col justify-between rounded-3xl p-6`}>
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">{p.name}</h2>
                {p.popular && <span className="btn-lime rounded-full px-2.5 py-0.5 text-[11px] font-bold">Popular</span>}
              </div>
              <p className="text-xs text-[var(--muted)]">{p.location}</p>
              <div className="mt-4 text-3xl font-extrabold">
                {formatPrice(p.price)}<span className="text-xs font-normal text-[var(--muted)]">/month</span>
              </div>
              <PlanSpecs specs={[["cpu", "CPU", p.vCores], ["ram", "Memory", p.ram], ["storage", "Storage", p.storage], ["network", "Network", p.bandwidth]]} />
            </div>
            <a href={orderUrl(p)} target="_blank" rel="noopener noreferrer" className="btn-lime mt-6 block rounded-xl py-2.5 text-center text-xs font-bold">
              Order Now ↗
            </a>
          </div>
        ))}
      </div>
      </div>

      <InfrastructureGrid variant="vds" />
      <ServicePageExtras variant="vds" />
      <ComparisonMatrix />
      <CtaBanner />
    </div>
  );
}
