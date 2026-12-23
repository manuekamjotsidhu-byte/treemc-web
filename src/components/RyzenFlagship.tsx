"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import catalog from "../data/catalog.json";
import { orderUrl } from "../lib/order";
import { useCurrency } from "../context/CurrencyContext";

const PICKS = [
  { id: "mc-ryzen-flare", fits: "A small server with friends" },
  { id: "mc-ryzen-surge", fits: "Plugins and a growing community" },
  { id: "mc-ryzen-blaze", fits: "Large modpacks and busy servers" },
];

// AMD's published figures for the Ryzen 9 9950X.
const CHIP = [["16", "cores"], ["5.7 GHz", "max boost"], ["Zen 5", "architecture"]];

export default function RyzenFlagship() {
  const { formatPrice } = useCurrency();
  const plans = PICKS.flatMap((x) => {
    const plan = catalog.mcRyzen.find((p) => p.id === x.id);
    return plan ? [{ ...x, plan }] : [];
  });

  return (
    <section className="rv mx-auto max-w-6xl px-4 pb-16 sm:px-6" aria-labelledby="ryzen-flagship">
      <div className="flagship grid gap-10 overflow-hidden rounded-3xl p-6 text-white sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <div className="flex items-center gap-3">
            <img src="/cpu/ryzen9.png" alt="" width={56} height={56} loading="lazy" className="h-14 w-14 rounded-xl object-contain" />
            <p className="flex items-center gap-2 text-sm font-semibold text-white/80">
              <img src="/flags/india.png" alt="" width={24} height={16} loading="lazy" className="h-3.5 w-5 rounded-sm object-cover" /> Delhi, India
            </p>
          </div>
          <h2 id="ryzen-flagship" className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
            Minecraft on <span className="text-[var(--lime)]">Ryzen 9 9950X</span>
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75">
            Our fastest Minecraft plans. Minecraft leans on one fast core for most of its work, so a high clock speed helps most with modpacks and full servers.
          </p>
          <dl className="mt-7 flex flex-wrap gap-x-8 gap-y-4">
            {CHIP.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="text-xs text-white/60">{label}</dt>
                <dd className="text-2xl font-semibold tracking-tight">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-white/50">AMD specifications for the processor. Your plan gets the CPU share listed.</p>
        </div>

        <div>
          <ul className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.04]">
            {plans.map(({ plan, fits }) => (
              <li key={plan.id} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 p-5 sm:grid-cols-[1fr_7rem_auto]">
                <div className="min-w-0">
                  <h3 className="text-base font-semibold">{plan.name}</h3>
                  <p className="text-sm text-white/75">{fits}</p>
                  <p className="mt-1 text-xs text-white/60">{plan.ram} RAM · {plan.cpu} · {plan.nvme}</p>
                </div>
                <p className="text-right text-xl font-semibold tabular-nums tracking-tight">
                  {formatPrice(plan.price)}<span className="block text-xs font-normal tracking-normal text-white/60">per month</span>
                </p>
                <a href={orderUrl(plan)} target="_blank" rel="noopener noreferrer" aria-label={`Order ${plan.name} on Ryzen`} className="btn-lime col-span-2 inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl px-4 text-sm font-bold sm:col-span-1">
                  Order <ArrowUpRight className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
          <Link href="/minecraft-hosting?cpu=ryzen" className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-white hover:underline">
            See all {catalog.mcRyzen.length} Ryzen plans <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
