"use client";

import { MinecraftExtras } from "../../src/components/MinecraftExtras";

import React, { useState } from "react";
import { Check, Cpu, HardDrive, ShieldCheck } from "lucide-react";
import PlanSpecs from "../../src/components/PlanSpecs";
import { MC_CPUS, inRegion, orderUrl } from "../../src/lib/order";
import catalog from "../../src/data/catalog.json";
import { useCurrency } from "../../src/context/CurrencyContext";
import { CtaBanner, FaqSection, InfrastructureGrid } from "../../src/components/ServiceDetails";
import ServiceHeroBanner from "../../src/components/ServiceHeroBanner";
import MinecraftPlanFinder from "../../src/components/MinecraftPlanFinder";

const MC_FAQ = [
  { q: "Does TreeMC support both Java Edition and Bedrock / GeyserMC?", a: "Yes! You can run Paper, Purpur, Spigot, Fabric, Forge, Velocity, Bedrock Dedicated Server, or Java + Bedrock crossplay via GeyserMC & Floodgate." },
  { q: "What is the difference between Intel® Xeon® and AMD EPYC™ plans?", a: "Intel® Xeon® plans (Sprout–Titan Oak) deliver reliable multi-core performance for smooth survival SMPs, while AMD EPYC™ plans (Ember–Titan) provide high-clock performance for heavy modpacks and large player counts." },
  { q: "Where are the Ryzen 9 plans?", a: "The AMD Ryzen™ 9 9950X plans run in Delhi, India. They have the same memory, storage and backup sizes as the AMD EPYC™ plans and cost more." },
  { q: "Are automated backups and SFTP included?", a: "Yes, every plan includes automated backups, full SFTP access, sub-user permissions, and one-click modpack/plugin installation in our Pterodactyl panel." },
];

export default function MinecraftPage() {
  const { formatPrice } = useCurrency();
  const [region, setRegion] = useState<"India" | "Dubai">("India");
  const [cpuFamily, setCpuFamily] = useState<"xeon" | "epyc" | "ryzen">("xeon");

  const plans = (cpuFamily === "xeon" ? catalog.mcBudget : cpuFamily === "epyc" ? catalog.mcPerf : catalog.mcRyzen).map((p) => inRegion(p, region));
  const cpuLabel = cpuFamily === "xeon" ? "Intel® Xeon®" : cpuFamily === "epyc" ? "AMD EPYC™" : "AMD Ryzen™ 9 9950X";
  const cpuShort = cpuFamily === "xeon" ? "Intel Xeon" : cpuFamily === "epyc" ? "AMD EPYC" : "Ryzen 9 9950X";

  return (
    <div>
      <ServiceHeroBanner
        badge="Java & Bedrock · India & Dubai"
        title={<>Minecraft <span className="serif-it">server hosting</span></>}
        subtitle="Low-latency Java & Bedrock servers: Intel® Xeon® and AMD EPYC™ in India and Dubai, plus AMD Ryzen™ 9 9950X in Delhi, with NVMe SSDs and DDoS protection."
        image="/images/minecraft-banner.webp"
      />
      <div id="plans" className="scroll-mt-20" />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">

      <div className="rv mb-8 flex flex-col gap-5 sm:flex-row sm:items-end">
        <div className="w-full sm:w-auto"><p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">Location</p><div className="grid grid-flow-col auto-cols-fr gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] p-1">
          {(["India", "Dubai"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                setRegion(r);
                if (!(MC_CPUS[r] as readonly string[]).includes(cpuFamily)) setCpuFamily("xeon");
              }}
              className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[5px] px-2 py-2.5 text-[13px] font-semibold transition sm:px-4 sm:text-sm ${
                region === r ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950" : "text-[var(--muted)]"
              }`}
            >
              <img width="24" height="16" loading="lazy" decoding="async" src={r === "India" ? "/flags/india.png" : "/flags/dubai.png"} alt={r} className="h-4 w-6 rounded object-cover" />
              {r === "India" ? "India" : "Dubai"}
            </button>
          ))}
        </div></div>

        <div className="w-full sm:w-auto"><p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">Processor</p><div className="grid grid-flow-col auto-cols-fr gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] p-1">
          <button
            type="button"
            onClick={() => setCpuFamily("xeon")}
            className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[5px] px-2 py-2.5 text-[13px] font-semibold transition sm:px-4 sm:text-sm ${
              cpuFamily === "xeon" ? "btn-lime" : "text-[var(--muted)]"
            }`}
          >
            <img width="16" height="16" loading="lazy" decoding="async" src="/cpu/intel.png" alt="Intel Xeon" className="hidden h-4 w-4 rounded-sm object-contain sm:block" />
            Intel® Xeon®
          </button>
          <button
            type="button"
            onClick={() => setCpuFamily("epyc")}
            className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[5px] px-2 py-2.5 text-[13px] font-semibold transition sm:px-4 sm:text-sm ${
              cpuFamily === "epyc" ? "btn-lime" : "text-[var(--muted)]"
            }`}
          >
            <img width="16" height="16" loading="lazy" decoding="async" src="/cpu/epyc.png" alt="AMD EPYC" className="hidden h-4 w-4 rounded-sm object-contain sm:block" />
            AMD EPYC™
          </button>
          {region === "India" && (
          <button
            type="button"
            onClick={() => setCpuFamily("ryzen")}
            className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[5px] px-2 py-2.5 text-[13px] font-semibold transition sm:px-4 sm:text-sm ${
              cpuFamily === "ryzen" ? "btn-lime" : "text-[var(--muted)]"
            }`}
          >
            <img width="16" height="16" loading="lazy" decoding="async" src="/cpu/ryzen9.png" alt="AMD Ryzen 9" className="hidden h-4 w-4 rounded-sm object-contain sm:block" />
            Ryzen 9
          </button>
          )}
        </div></div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((p) => (
          <div key={p.id} className="rv card-clean flex flex-col justify-between rounded-3xl p-6">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold">{p.name}</h3>
                {p.popular && <span className="btn-lime rounded-md px-2.5 py-0.5 text-[11px] font-bold">Popular</span>}
              </div>
              <p className="mt-1 text-xs text-[var(--muted)]">{cpuFamily === "ryzen" ? "India (Delhi)" : region} · {cpuLabel}</p>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-3xl font-extrabold">{formatPrice(p.price)}</span>
                <span className="text-xs text-[var(--muted)]">/month</span>
              </div>
              <PlanSpecs specs={[["ram", "Memory", p.ram], ["cpu", "CPU", `${p.cpu} ${cpuShort}`], ["storage", "Storage", p.nvme], ["backup", "Backups", `${p.backups} automated`], ["shield", "Protection", "DDoS Protection"]]} />
            </div>
            <a href={orderUrl(p, region)} target="_blank" rel="noopener noreferrer" className="btn-lime mt-5 block w-full rounded-xl py-2.5 text-center text-xs font-bold">
              Order Now ↗
            </a>
          </div>
        ))}
      </div>

      <div className="mt-12"><MinecraftPlanFinder region={region} /></div>
      </div>

      <InfrastructureGrid variant="minecraft" />
      <MinecraftExtras />
      <FaqSection items={MC_FAQ} title="Minecraft Hosting FAQ" />
      <CtaBanner />
    </div>
  );
}
