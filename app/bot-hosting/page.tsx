"use client";

import { ServicePageExtras } from "../../src/components/ServicePageExtras";

import React from "react";
import { Bot, Cpu, HardDrive } from "lucide-react";
import PlanSpecs from "../../src/components/PlanSpecs";
import PlanSelectorGrid, { formatCpuSpec } from "../../src/components/PlanSelectorGrid";
import { orderUrl } from "../../src/lib/order";
import catalog from "../../src/data/catalog.json";
import { useCurrency } from "../../src/context/CurrencyContext";
import { CtaBanner, InfrastructureGrid } from "../../src/components/ServiceDetails";
import ServiceHeroBanner from "../../src/components/ServiceHeroBanner";

export default function BotHostingPage() {
  const { formatPrice } = useCurrency();
  return (
    <div>
      <ServiceHeroBanner
        badge="24/7 Always-On Bot Runtimes"
        title={<>Discord <span className="serif-it font-normal">Bot Hosting</span></>}
        subtitle="Run Node.js, Python, Java, Go, and Lavalink bots 24/7 with instant Pterodactyl panel access."
        image="/images/treemc-banner.webp"
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <PlanSelectorGrid
          plans={catalog.botPlans}
          gridClassName="grid gap-6 sm:grid-cols-3"
          renderCard={(p) => (
            <div key={p.id} className="rv card-clean flex flex-col justify-between rounded-3xl p-6">
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">{p.name}</h2>
                  {p.popular && <span className="btn-lime rounded-full px-2.5 py-0.5 text-[11px] font-bold">Popular</span>}
                </div>
                <p className="mt-1 text-xs text-[var(--muted)]">{p.location} · {p.cpuModel}</p>
                <div className="mt-4 text-3xl font-extrabold">
                  {formatPrice(p.price)}<span className="text-xs font-normal text-[var(--muted)]">/month</span>
                </div>
                <PlanSpecs specs={[["location", "Location", p.location], ["cpu", "CPU", formatCpuSpec(p.cpu, p.cpuModel)], ["ram", "Memory", p.ram], ["storage", "Storage", p.storage]]} />
                <p className="mt-4 text-xs font-medium">{p.runtime}</p>
              </div>
              <a href={orderUrl(p)} target="_blank" rel="noopener noreferrer" className="btn-lime mt-6 block rounded-xl py-2.5 text-center text-xs font-bold">
                Order Now ↗
              </a>
            </div>
          )}
        />
      </div>

      <InfrastructureGrid variant="bot" />
      <ServicePageExtras variant="bot" />
      <CtaBanner />
    </div>
  );
}
