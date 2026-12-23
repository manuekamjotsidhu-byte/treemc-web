import React from "react";
import { Archive, Cpu, Database, HardDrive, MapPin, MemoryStick, Network, ShieldCheck, Terminal } from "lucide-react";

const ICONS = { cpu: Cpu, ram: MemoryStick, storage: HardDrive, network: Network, shield: ShieldCheck, runtime: Terminal, backup: Archive, database: Database, location: MapPin };

export type Spec = [icon: keyof typeof ICONS, label: string, value: React.ReactNode];

export default function PlanSpecs({ specs }: { specs: Spec[] }) {
  return (
    <dl className="mt-5 space-y-3 border-t border-[var(--border)] pt-5 text-sm">
      {specs.map(([icon, label, value]) => {
        const Icon = ICONS[icon];
        return (
          <div key={label} className="flex items-start gap-3">
            <dt className="flex shrink-0 items-center gap-2 text-[var(--muted)]">
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              {label}
            </dt>
            <dd className="ml-auto min-w-0 text-right font-medium leading-snug">{value}</dd>
          </div>
        );
      })}
    </dl>
  );
}
