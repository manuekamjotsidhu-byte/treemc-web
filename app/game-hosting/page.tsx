"use client";

import React from "react";
import Link from "next/link";
import catalog from "../../src/data/catalog.json";
import { useCurrency } from "../../src/context/CurrencyContext";
import ServiceHeroBanner from "../../src/components/ServiceHeroBanner";
import PlanSpecs from "../../src/components/PlanSpecs";
import { CtaBanner } from "../../src/components/ServiceDetails";
import SoftwareLibrary from "../../src/components/SoftwareLibrary";
import { orderUrl } from "../../src/lib/order";

export default function GameHostingPage() {
  const { formatPrice } = useCurrency();
  const groups = [
    { id: "rust", title: "Rust plans", plans: catalog.rustPlans, extra: () => null },
    { id: "fps", title: "FPS & Source game plans", plans: catalog.fpsPlans, extra: (p: any) => ["runtime", "Games", p.games] },
  ];
  return (
    <div>
      <ServiceHeroBanner
        badge="Rust · CS:GO · Garry's Mod · TF2 · ARK"
        title={<>Rust &amp; <span className="serif-it">Source games</span></>}
        subtitle="Rust, Counter-Strike: Global Offensive, Garry's Mod, Team Fortress 2, ARK and Insurgency servers with NVMe storage and DDoS protection."
        image="/images/fps-banner.webp"
      />
      <div id="plans" className="scroll-mt-20" />
      {groups.map((g) => (
        <section key={g.id} id={g.id} className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-12 sm:px-6">
          <h2 className="mb-5 text-2xl font-extrabold">{g.title}</h2>
          {g.id === "rust" && <p className="-mt-3 mb-5 text-sm text-[var(--muted)]">Details, sizing and setup help are on the <Link href="/rust-hosting" className="font-bold hover:underline">Rust server hosting page</Link>.</p>}
          <div className="grid gap-5 sm:grid-cols-2">
            {(g.plans as any[]).map((p) => (
              <div key={p.id} className="card-clean flex flex-col rounded-3xl p-6">
                <h3 className="text-lg font-bold">{p.name}</h3>
                <p className="mt-3 text-3xl font-extrabold">{formatPrice(p.price)}<span className="text-xs font-normal text-[var(--muted)]">/month</span></p>
                <PlanSpecs specs={[["ram", "Memory", p.ram], ["cpu", "CPU", p.cpu], ["storage", "Storage", p.storage], ...(g.extra(p) ? [g.extra(p) as any] : []), ["shield", "Protection", "DDoS Protection"]]} />
                <a href={orderUrl(p)} target="_blank" rel="noopener noreferrer" className="btn-lime mt-5 block rounded-xl py-2.5 text-center text-xs font-bold">Order Now ↗</a>
              </div>
            ))}
          </div>
        </section>
      ))}
      <SoftwareLibrary />
      <CtaBanner />
    </div>
  );
}
