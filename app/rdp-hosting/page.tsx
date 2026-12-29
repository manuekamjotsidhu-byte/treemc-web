"use client";

import { ServicePageExtras } from "../../src/components/ServicePageExtras";

import React from "react";
import { Check, Cpu, HardDrive, Network } from "lucide-react";
import PlanSpecs from "../../src/components/PlanSpecs";
import { orderUrl } from "../../src/lib/order";
import catalog from "../../src/data/catalog.json";
import { useCurrency } from "../../src/context/CurrencyContext";
import { ComparisonMatrix, CtaBanner, InfrastructureGrid } from "../../src/components/ServiceDetails";
import ServiceHeroBanner from "../../src/components/ServiceHeroBanner";

export default function RdpPage() {
  const { formatPrice } = useCurrency();
  return (
    <div>
      <ServiceHeroBanner
        badge="India (Noida) · Windows Server · Full Admin Access"
        title={<>Windows <span className="serif-it font-normal">RDP Hosting</span></>}
        subtitle="24/7 Windows Remote Desktop servers in Noida, India with ECC memory, NVMe SSD storage, and 1 Gbps unmetered bandwidth."
        image="/images/rdp-service.webp"
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="rv card-clean mx-auto mb-8 max-w-3xl rounded-2xl p-4 text-center">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
            Processors powering Windows RDP in India (Noida)
          </div>
          <div className="mt-2.5 flex flex-wrap justify-center gap-2">
            {["Intel® Xeon® E5-2673 v4", "Intel® Xeon® E5-2682 v4", "Intel® Xeon® Platinum 8168", "Intel® Xeon® Platinum 8269CY"].map((m) => (
              <span key={m} className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs font-semibold">
                {m}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {catalog.rdpPlans.map((p) => (
            <div key={p.id} className="rv card-clean card-lift flex flex-col justify-between rounded-3xl p-6">
              <div>
                <h2 className="text-lg font-semibold">{p.name}</h2>
                <p className="text-xs text-[var(--muted)]">{p.location}</p>
                <div className="mt-4 text-3xl font-extrabold">
                  {formatPrice(p.price)}<span className="text-xs font-normal text-[var(--muted)]">/month</span>
                </div>
                <PlanSpecs specs={[["cpu", "CPU", `${p.vCores} Intel Xeon vCores`], ["ram", "Memory", p.ram], ["storage", "Storage", p.storage], ["network", "Network", p.bandwidth]]} />
              </div>
              <a href={orderUrl(p)} target="_blank" rel="noopener noreferrer" className="btn-lime mt-6 block rounded-xl py-2.5 text-center text-xs font-bold">
                Order Now ↗
              </a>
            </div>
          ))}
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <div className="card-clean rounded-2xl p-6">
            <h2 className="text-lg font-semibold tracking-tight">Available Operating Systems</h2>
            <p className="mt-1 text-xs text-[var(--muted)]">Choose from Windows OS templates pre-installed with full Administrator access.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Windows Server 2025", "Windows Server 2022", "Windows Server 2019", "Windows 11", "Windows 10"].map((os) => (
                <span key={os} className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium">{os}</span>
              ))}
            </div>
          </div>
          <div className="card-clean rounded-2xl p-6">
            <h2 className="text-lg font-semibold tracking-tight">Included with Every RDP</h2>
            <p className="mt-1 text-xs text-[var(--muted)]">Dedicated Noida resources with no overselling.</p>
            <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-[var(--muted)]">
              {["Dedicated India IPv4", "Full Admin Access", "MetaTrader 4/5 Ready", "Unmetered 1 Gbps", "Advance DDoS Mitigation", "Upgrade Anytime"].map((feat) => (
                <div key={feat} className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-emerald-500" /> {feat}</div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <InfrastructureGrid variant="rdp" />
      <ServicePageExtras variant="rdp" />
      <ComparisonMatrix />
      <CtaBanner />
    </div>
  );
}
