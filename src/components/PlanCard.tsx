"use client";

import React from "react";
import { useCurrency } from "../context/CurrencyContext";
import PlanSpecs, { type Spec } from "./PlanSpecs";

/** The one plan card used wherever a plan can be ordered. */
export default function PlanCard({ name, sub, price, specs, href, popular = false, label, note }: {
  name: string;
  sub?: React.ReactNode;
  price: number;
  specs: Spec[];
  href: string;
  popular?: boolean;
  /** small tag next to the name; "Popular" when the plan is marked popular */
  label?: string;
  note?: React.ReactNode;
}) {
  const { formatPrice } = useCurrency();
  const tag = label ?? (popular ? "Popular" : undefined);
  return (
    <div className={`card-clean flex flex-col rounded-xl p-6 ${popular ? "border-[var(--accent)]" : ""}`}>
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold leading-snug">{name}</h3>
        {tag && <span className="tag mt-0.5">{tag}</span>}
      </div>
      {sub && <p className="mt-1 text-sm text-[var(--muted)]">{sub}</p>}
      <p className="mt-5 text-3xl font-semibold tabular-nums tracking-tight">
        {formatPrice(price)}
        <span className="ml-1 text-sm font-normal tracking-normal text-[var(--muted)]">/month</span>
      </p>
      {note && <p className="mt-2 text-sm text-[var(--accent)]">{note}</p>}
      <PlanSpecs specs={specs} />
      <div className="mt-auto pt-6">
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Order ${name}`} className={`btn w-full ${popular ? "btn-primary" : "btn-secondary"}`}>
          Order now
        </a>
      </div>
    </div>
  );
}
