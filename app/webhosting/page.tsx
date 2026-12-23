"use client";

import { ServicePageExtras } from "../../src/components/ServicePageExtras";

import React from "react";
import { Check, Globe, HardDrive, ShieldCheck } from "lucide-react";
import PlanSpecs from "../../src/components/PlanSpecs";
import PlanSelectorGrid, { formatCpuSpec } from "../../src/components/PlanSelectorGrid";
import { orderUrl } from "../../src/lib/order";
import catalog from "../../src/data/catalog.json";
import { useCurrency } from "../../src/context/CurrencyContext";
import { CtaBanner, InfrastructureGrid } from "../../src/components/ServiceDetails";
import ServiceHeroBanner from "../../src/components/ServiceHeroBanner";

export default function WebHostingPage() {
  const { formatPrice } = useCurrency();
  return (
    <div>
      <ServiceHeroBanner
        badge="Pterodactyl Panel · NVMe"
        title={<>Fast <span className="serif-it font-normal">Web Hosting</span></>}
        subtitle="Fast NVMe web hosting powered by Pterodactyl Panel for PHP-FPM, Nginx, Node.js & Next.js."
        image="/images/features-6.png"
      />
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <PlanSelectorGrid
            plans={catalog.webPlans}
            gridClassName="grid gap-6 sm:grid-cols-2"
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
                  <PlanSpecs specs={[["location", "Location", p.location], ["cpu", "CPU", formatCpuSpec(p.cpu, p.cpuModel)], ["ram", "Memory", p.ram], ["storage", "Storage", p.storage], ["database", "Databases", p.databases], ["backup", "Backups", p.backups], ["runtime", "Panel", p.panel]]} />
                </div>
                <a href={orderUrl(p)} target="_blank" rel="noopener noreferrer" className="btn-lime mt-6 block rounded-xl py-2.5 text-center text-xs font-bold">
                  Order Now ↗
                </a>
              </div>
            )}
          />
        </div>
        <div className="mt-12 card-clean rounded-2xl p-6">
          <h2 className="text-lg font-semibold tracking-tight">Supported Web Stacks</h2>
          <p className="mt-1 text-xs text-[var(--muted)]">Pick your preferred web runtime at checkout, deployed directly on Pterodactyl Panel with SFTP &amp; AutoSSL.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: "PHP-FPM + Nginx", desc: "WordPress, Laravel, custom PHP apps" },
              { name: "Node.js / Next.js", desc: "Full-stack React, SSR & APIs" },
              { name: "Nginx Static", desc: "Ultra-fast HTML, Vite & React SPAs" },
              { name: "LumenWeb", desc: "Lightweight managed web runtime" },
            ].map((st) => (
              <div key={st.name} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <div className="text-sm font-bold">{st.name}</div>
                <div className="mt-1 text-xs text-[var(--muted)]">{st.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <InfrastructureGrid variant="web" />
      <ServicePageExtras variant="web" />
      <CtaBanner />
    </div>
  );
}
