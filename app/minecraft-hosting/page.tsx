"use client";

import { MinecraftExtras } from "../../src/components/MinecraftExtras";

import React, { useEffect, useState } from "react";
import { Check, Cpu, HardDrive, ShieldCheck } from "lucide-react";
import PlanSpecs from "../../src/components/PlanSpecs";
import { MC_CPUS, inRegion, orderUrl } from "../../src/lib/order";
import catalog from "../../src/data/catalog.json";
import { useCurrency } from "../../src/context/CurrencyContext";
import { CtaBanner, FaqSection, InfrastructureGrid } from "../../src/components/ServiceDetails";
import ServiceHeroBanner from "../../src/components/ServiceHeroBanner";
import BuyWithConfidence from "../../src/components/BuyWithConfidence";
import MinecraftPlanFinder from "../../src/components/MinecraftPlanFinder";

const MC_FAQ = [
  { q: "Does TreeMC support both Java Edition and Bedrock / GeyserMC?", a: "Yes! You can run Paper, Purpur, Spigot, Fabric, Forge, Velocity, Bedrock Dedicated Server, or Java + Bedrock crossplay via GeyserMC & Floodgate." },
  { q: "Which processor should I pick?", a: "Intel® Xeon® plans (Sprout–Titan Oak) cost the least for the memory and suit survival servers. AMD EPYC™ plans (Ember–Titan) are the middle option for plugin servers. AMD Ryzen™ 9 9950X plans in Delhi are the best fit for modpacks and busy servers." },
  { q: "Where are the Ryzen 9 plans?", a: "The AMD Ryzen™ 9 9950X plans run in Delhi, India. They have the same memory, storage and backup sizes as the AMD EPYC™ plans and cost more." },
  { q: "Are automated backups and SFTP included?", a: "Yes, every plan includes automated backups, full SFTP access, sub-user permissions, and one-click modpack/plugin installation in our Pterodactyl panel." },
];

export default function MinecraftPage() {
  const { formatPrice } = useCurrency();
  const [region, setRegion] = useState<"India" | "Dubai">("India");
  const [cpuFamily, setCpuFamily] = useState<"xeon" | "epyc" | "ryzen">("xeon");

  // /minecraft-hosting?cpu=ryzen opens on the Ryzen plans
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("cpu") === "ryzen") setCpuFamily("ryzen");
  }, []);

  const plans = (cpuFamily === "xeon" ? catalog.mcBudget : cpuFamily === "epyc" ? catalog.mcPerf : catalog.mcRyzen).map((p) => inRegion(p, region));
  const cpuLabel = cpuFamily === "xeon" ? "Intel® Xeon®" : cpuFamily === "epyc" ? "AMD EPYC™" : "AMD Ryzen™ 9 9950X";
  const cpuShort = cpuFamily === "xeon" ? "Intel Xeon" : cpuFamily === "epyc" ? "AMD EPYC" : "Ryzen 9 9950X";

  return (
    <div>
      <ServiceHeroBanner
        badge="Java & Bedrock"
        title={<><span className="font-pixel tracking-normal">Minecraft</span> hosting <span className="serif-it font-normal">worldwide</span></>}
        subtitle="Low-latency Java & Bedrock servers: Intel® Xeon® and AMD EPYC™ in India and Dubai, plus AMD Ryzen™ 9 9950X in Delhi, with NVMe SSDs and DDoS protection."
        image="/images/minecraft-banner.webp"
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">

      <div className="rv mb-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <div className="card-clean inline-flex rounded-2xl p-1">
          {(["India", "Dubai"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                setRegion(r);
                if (!(MC_CPUS[r] as readonly string[]).includes(cpuFamily)) setCpuFamily("xeon");
              }}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                region === r ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950" : "text-[var(--muted)]"
              }`}
            >
              <img width="24" height="16" loading="lazy" decoding="async" src={r === "India" ? "/flags/india.png" : "/flags/dubai.png"} alt={r} className="h-4 w-6 rounded object-cover" />
              {r === "India" ? "India (Noida / Delhi)" : "Dubai (UAE)"}
            </button>
          ))}
        </div>

        <div className="card-clean inline-flex flex-wrap justify-center rounded-2xl p-1">
          <button
            type="button"
            onClick={() => setCpuFamily("xeon")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
              cpuFamily === "xeon" ? "btn-lime" : "text-[var(--muted)]"
            }`}
          >
            <img width="16" height="16" loading="lazy" decoding="async" src="/cpu/intel.png" alt="Intel Xeon" className="h-4 w-4 rounded-sm object-contain" />
            Intel® Xeon®
          </button>
          <button
            type="button"
            onClick={() => setCpuFamily("epyc")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
              cpuFamily === "epyc" ? "btn-lime" : "text-[var(--muted)]"
            }`}
          >
            <img width="16" height="16" loading="lazy" decoding="async" src="/cpu/epyc.png" alt="AMD EPYC" className="h-4 w-4 rounded-sm object-contain" />
            AMD EPYC™
          </button>
          {region === "India" && (
          <button
            type="button"
            onClick={() => setCpuFamily("ryzen")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
              cpuFamily === "ryzen" ? "btn-lime" : "text-[var(--muted)]"
            }`}
          >
            <img width="16" height="16" loading="lazy" decoding="async" src="/cpu/ryzen9.png" alt="AMD Ryzen 9" className="h-4 w-4 rounded-sm object-contain" />
            Ryzen 9
          </button>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((p) => (
          <div key={p.id} className="rv card-clean flex flex-col justify-between rounded-3xl p-6">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold">{p.name}</h3>
                {p.popular && <span className="btn-lime rounded-full px-2.5 py-0.5 text-[11px] font-bold">Popular</span>}
              </div>
              <p className="mt-1 text-xs text-[var(--muted)]">{cpuFamily === "ryzen" ? "India (Delhi)" : region} · {cpuLabel}</p>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-3xl font-extrabold">{formatPrice(p.price)}</span>
                <span className="text-xs text-[var(--muted)]">/month</span>
              </div>
              <PlanSpecs specs={[["location", "Location", cpuFamily === "ryzen" ? "Delhi, India" : region === "India" ? (cpuFamily === "epyc" ? "Delhi, India" : "Noida, India") : "Dubai, UAE"], ["ram", "Memory", p.ram], ["cpu", "CPU", `${p.cpu} · ${cpuShort}`], ["storage", "Storage", p.nvme], ["backup", "Backups", `${p.backups} automated`], ["shield", "Protection", "DDoS Protection"]]} />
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
      <BuyWithConfidence />
      <FaqSection items={MC_FAQ} title="Minecraft Hosting FAQ" />
      <CtaBanner />
    </div>
  );
}
