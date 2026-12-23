import React from "react";
import { Archive, Cpu, Database, HardDrive, MapPin, MemoryStick, Network, ShieldCheck, Terminal } from "lucide-react";

const ICONS = { cpu: Cpu, ram: MemoryStick, storage: HardDrive, network: Network, shield: ShieldCheck, runtime: Terminal, backup: Archive, database: Database, location: MapPin };

export type Spec = [icon: keyof typeof ICONS, label: string, value: React.ReactNode];

export default function PlanSpecs({ specs }: { specs: Spec[] }) {
  return (
    <dl className="mt-4 divide-y divide-[var(--border)] border-y border-[var(--border)]">
      {specs.map(([icon, label, value]) => {
        const Icon = ICONS[icon];
        return (
          <div key={label} className="flex items-center gap-3 py-2.5">
            <dt className="flex shrink-0 items-center gap-2 text-xs text-[var(--muted)]">
              <span aria-hidden="true" className="shrink-0 text-[var(--accent-text)]">
                <Icon className="h-3.5 w-3.5" />
              </span>
              {label}
            </dt>
            <dd className="ml-auto min-w-0 text-right text-xs font-semibold leading-snug">{value}</dd>
          </div>
        );
      })}
    </dl>
  );
}
