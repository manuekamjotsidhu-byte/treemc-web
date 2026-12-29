import React from "react";
import { parseCpu } from "../lib/cpus";

const GRID: Record<number, string> = { 1: "", 2: "", 4: "" };

/** Processor list above a plan grid. Give it a key when the list changes, so the tiles come in again. */
export default function CpuModels({ title, models, note }: { title: string; models: string[]; note?: string }) {
  return (
    <div className="card-clean mx-auto mb-8 max-w-3xl rounded-2xl p-4 sm:p-5">
      <h2 className="text-center text-sm font-semibold tracking-normal text-[var(--muted)]">{title}</h2>
      <ul className={`mt-3.5 grid grid-cols-2 gap-2 ${GRID[models.length] ?? "sm:grid-cols-3"}`}>
        {models.map((full, i) => {
          const { brand, model, clock, place } = parseCpu(full);
          return (
            <li key={full} style={{ "--d": `${i * 45}ms` } as React.CSSProperties} className="swap-in rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 sm:px-3.5">
              {brand && <div className="text-[11px] text-[var(--muted)]">{brand}</div>}
              <div className="text-sm font-bold leading-tight">{model}</div>
              {(clock || place) && (
                <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-2 text-xs text-[var(--muted)]">
                  <span className="tabular-nums">{clock}</span>
                  <span>{place}</span>
                </div>
              )}
            </li>
          );
        })}
      </ul>
      {note && <p className="mt-3 text-center text-xs text-[var(--muted)]">{note}</p>}
    </div>
  );
}
