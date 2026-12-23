import React from "react";
import { Bot, Cpu, Gamepad2, Globe, HardDrive, Network, ShieldCheck, Wallet, Zap, type LucideIcon } from "lucide-react";

type Item = [label: string, meta: string, icon: LucideIcon];

const SOFTWARE: Item[] = [
  ["Paper and Purpur", "Minecraft Java", Gamepad2],
  ["Fabric and Forge", "Modded Minecraft", Gamepad2],
  ["Velocity and BungeeCord", "Server networks", Network],
  ["Bedrock", "Phone and console", Gamepad2],
  ["Rust", "Oxide and uMod", Zap],
  ["CS2 and Source", "Shooters", Gamepad2],
  ["Node.js and Python", "Discord bots", Bot],
  ["PHP and Nginx", "Websites", Globe],
];

const HARDWARE: Item[] = [
  ["Ryzen 9 9950X", "India", Cpu],
  ["AMD EPYC", "Six countries", Cpu],
  ["Intel Xeon", "India, Dubai, Germany", Cpu],
  ["NVMe storage", "Every plan", HardDrive],
  ["DDoS protection", "Every plan", ShieldCheck],
  ["1 Gbps ports", "Cloud VPS", Network],
  ["UPI and FamPay", "Pay in rupees", Wallet],
];

function Row({ items, reverse = false }: { items: Item[]; reverse?: boolean }) {
  return (
    <div className={`marquee-track ${reverse ? "is-reverse" : ""}`}>
      {/* The second copy makes the loop seamless and is hidden from screen readers. */}
      {[0, 1].map((copy) => (
        <ul key={copy} aria-hidden={copy === 1 || undefined} className={`flex shrink-0 gap-3 pr-3 ${copy === 1 ? "marquee-clone" : ""}`}>
          {items.map(([label, meta, Icon]) => (
            <li key={label} className="flex shrink-0 items-center gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-sm">
              <Icon className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <span className="font-semibold">{label}</span>
              <span className="text-[var(--muted)]">{meta}</span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export default function WorkloadMarquee() {
  return (
    <section aria-label="Software and hardware we offer" className="marquee space-y-3 overflow-hidden pb-16 sm:pb-[5.5rem]">
      <Row items={SOFTWARE} />
      <Row items={HARDWARE} reverse />
    </section>
  );
}
