"use client";

import React from "react";
import { Bot, Cpu, Gamepad2, Globe, HardDrive, Network, ShieldCheck, Wallet, Zap } from "lucide-react";

type MarqueeItem = {
  label: string;
  meta: string;
  icon: React.ComponentType<{ className?: string }>;
};

const WORKLOADS: MarqueeItem[] = [
  { label: "PaperMC & Purpur", meta: "Minecraft Java", icon: Gamepad2 },
  { label: "Fabric & Forge", meta: "Modded MC", icon: Gamepad2 },
  { label: "Velocity & Bungee", meta: "Proxy Network", icon: Network },
  { label: "Bedrock Dedicated", meta: "Crossplay Ready", icon: Gamepad2 },
  { label: "Rust Dedicated", meta: "Oxide / uMod", icon: Zap },
  { label: "CS:GO & Source", meta: "Low-Latency Tick", icon: Gamepad2 },
  { label: "Node.js & Python", meta: "Discord Bots", icon: Bot },
  { label: "PHP-FPM + Nginx", meta: "Web Stack", icon: Globe },
];

const INFRASTRUCTURE: MarqueeItem[] = [
  { label: "Ryzen 9 9950X", meta: "Delhi, India", icon: Cpu },
  { label: "AMD EPYC", meta: "Delhi & Dubai", icon: Cpu },
  { label: "Intel Xeon", meta: "Noida & Dubai", icon: Cpu },
  { label: "Gen4 NVMe SSD", meta: "RAID Storage", icon: HardDrive },
  { label: "1 Gbps Uplink", meta: "6 Regions", icon: Network },
  { label: "L3/L4/L7 DDoS", meta: "Always-On", icon: ShieldCheck },
  { label: "Instant Deploy", meta: "Pterodactyl Panel", icon: Zap },
  { label: "UPI & FamPay", meta: "Instant Billing", icon: Wallet },
];

function MarqueeRow({ items, reverse = false }: { items: MarqueeItem[]; reverse?: boolean }) {
  return (
    <div className="w-full overflow-hidden">
      <div className={`marquee-track ${reverse ? "is-reverse" : ""}`}>
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1 ? true : undefined}
            className={`flex shrink-0 items-center gap-3 ${copy === 1 ? "marquee-clone" : ""}`}
          >
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={`${copy}-${item.label}`}
                  className="inline-flex shrink-0 items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3.5 py-2 text-xs shadow-xs transition hover:-translate-y-0.5 hover:border-lime-600/40 dark:hover:border-[var(--lime)]/40"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-slate-900/5 text-lime-700 dark:bg-white/10 dark:text-[var(--lime)]">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-semibold text-[var(--ink)]">{item.label}</span>
                  <span className="text-[var(--muted)]">{item.meta}</span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function WorkloadMarquee() {
  return (
    <section aria-label="Supported workloads and infrastructure" className="rv mx-auto max-w-6xl px-4 pb-10 sm:px-6">
      <div className="marquee-group marquee-mask flex flex-col gap-3 overflow-hidden py-2">
        <MarqueeRow items={WORKLOADS} />
        <MarqueeRow items={INFRASTRUCTURE} reverse />
      </div>
    </section>
  );
}
