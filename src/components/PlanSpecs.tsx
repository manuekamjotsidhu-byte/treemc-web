import React from "react";
import { Archive, Cpu, Database, HardDrive, MemoryStick, Network, ShieldCheck, Terminal } from "lucide-react";

const ICONS = { cpu: Cpu, ram: MemoryStick, storage: HardDrive, network: Network, shield: ShieldCheck, runtime: Terminal, backup: Archive, database: Database };

export type Spec = [icon: keyof typeof ICONS, label: string, value: React.ReactNode];

export default function PlanSpecs({ specs }: { specs: Spec[] }) {
  return (
    <dl className="mt-4 divide-y divide-[var(--border)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)]">
      {specs.map(([icon, label, value]) => {
        const Icon = ICONS[icon];
        return (
          <div key={label} className="flex items-center gap-2.5 px-3 py-2.5">
            <dt className="flex shrink-0 items-center gap-2.5 text-[11px] font-medium text-[var(--muted)]">
              <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <Icon className="h-3.5 w-3.5" />
              </span>
              {label}
            </dt>
            <dd className="ml-auto min-w-0 text-right text-xs font-bold leading-snug [overflow-wrap:anywhere]">{value}</dd>
          </div>
        );
      })}
    </dl>
  );
}
