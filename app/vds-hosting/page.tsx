"use client";

import { ServicePageExtras } from "../../src/components/ServicePageExtras";

import React, { useState } from "react";
import { Check, Cpu, HardDrive, Network } from "lucide-react";
import PlanSpecs from "../../src/components/PlanSpecs";
import { orderUrl } from "../../src/lib/order";
import catalog from "../../src/data/catalog.json";
import { useCurrency } from "../../src/context/CurrencyContext";
import { ComparisonMatrix, CtaBanner, InfrastructureGrid } from "../../src/components/ServiceDetails";
import ServiceHeroBanner from "../../src/components/ServiceHeroBanner";

const VDS_CPUS = {
  "xeon-vds": [
    "Intel® Xeon® E5-2673 v4 (2.30 GHz) · Noida",
    "Intel® Xeon® E5-2682 v4 (2.50 GHz) · Noida",
    "Intel® Xeon® Platinum 8168 (2.70 GHz) · Noida",
    "Intel® Xeon® Platinum 8269CY (2.50 GHz) · Noida",
  ],
  "epyc-vds": [
    "AMD EPYC™ 7F72 (3.20 GHz) · Delhi",
    "AMD EPYC™ 7K62 (2.60 GHz) · Noida",
  ],
};

export default function VdsHostingPage() {
  const { formatPrice } = useCurrency();
  const [family, setFamily] = useState<"xeon-vds" | "epyc-vds">("xeon-vds");
  const filtered = catalog.vdsPlans.filter((p: any) => p.family === family);

  return (
    <div>
      <ServiceHeroBanner
        badge="Dedicated CPU cores · India"
        title={<>India <span className="serif-it">VDS hosting</span></>}
        subtitle="Dedicated Intel® Xeon® & AMD EPYC™ CPU cores with ECC RAM and Enterprise NVMe in Noida & Delhi."
        image="/images/vps.webp"
      />
      <div id="plans" className="scroll-mt-20" />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">

      <div className="rv mb-8 flex justify-center">
        <div className="card-clean inline-flex rounded-2xl p-1">
          <button
            type="button"
            onClick={() => setFamily("xeon-vds")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
              family === "xeon-vds" ? "btn-lime" : "text-[var(--muted)]"
            }`}
          >
            <img width="16" height="16" loading="lazy" decoding="async" src="/cpu/intel.png" alt="Intel Xeon" className="h-4 w-4 rounded-sm object-contain" />
            Intel® Xeon® VDS
          </button>
          <button
            type="button"
            onClick={() => setFamily("epyc-vds")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
              family === "epyc-vds" ? "btn-lime" : "text-[var(--muted)]"
            }`}
          >
            <img width="16" height="16" loading="lazy" decoding="async" src="/cpu/epyc.png" alt="AMD EPYC" className="h-4 w-4 rounded-sm object-contain" />
            AMD EPYC™ VDS
          </button>
        </div>
      </div>

      <div className="rv card-clean mx-auto mb-8 max-w-3xl rounded-2xl p-4 text-center">
        <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
          Processors powering India · {family === "xeon-vds" ? "Intel® Xeon® VDS" : "AMD EPYC™ VDS"}
        </div>
        <div className="mt-2.5 flex flex-wrap justify-center gap-2">
          {VDS_CPUS[family].map((m) => (
            <span key={m} className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs font-semibold">
              {m}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p: any) => (
          <div key={p.id} className="rv card-clean flex flex-col justify-between rounded-3xl p-6">
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-xl">{p.name}</h2>
                {p.popular && <span className="btn-lime rounded-md px-2.5 py-0.5 text-[11px] font-bold">Popular</span>}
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
