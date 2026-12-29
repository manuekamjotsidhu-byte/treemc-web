"use client";

import React from "react";
import catalog from "../data/catalog.json";
import { orderUrl } from "../lib/order";
import Price from "./Price";
import PlanSpecs from "./PlanSpecs";
import PlanSelectorGrid, { formatCpuSpec } from "./PlanSelectorGrid";

export default function RustPlansClient() {
  return (
    <PlanSelectorGrid
      plans={catalog.rustPlans}
      gridClassName="grid gap-5 sm:grid-cols-2"
      renderCard={(p) => (
        <div key={p.id} className="card-clean card-lift flex flex-col rounded-3xl p-6">
          <h2 className="text-lg font-semibold">{p.name}</h2>
          <p className="mt-1 text-xs text-[var(--muted)]">{p.location} · {p.cpuModel}</p>
          <p className="mt-3 text-3xl font-extrabold">
            <Price inr={p.price} />
            <span className="text-xs font-normal text-[var(--muted)]">/month</span>
          </p>
          <PlanSpecs
            specs={[
              ["location", "Location", p.location],
              ["ram", "Memory", p.ram],
              ["cpu", "CPU", formatCpuSpec(p.cpu, p.cpuModel)],
              ["storage", "Storage", p.storage],
              ["shield", "Protection", p.protection],
            ]}
          />
          <a href={orderUrl(p)} target="_blank" rel="noopener noreferrer" className="btn-lime mt-5 block rounded-xl py-2.5 text-center text-xs font-bold">
            Order Now ↗
          </a>
        </div>
      )}
    />
  );
}
