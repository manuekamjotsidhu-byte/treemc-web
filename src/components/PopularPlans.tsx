"use client";

import React, { useState } from "react";
import Link from "next/link";
import catalog from "../data/catalog.json";
import { useCurrency } from "../context/CurrencyContext";
import { inRegion, orderUrl } from "../lib/order";
import PlanSpecs, { type Spec } from "./PlanSpecs";

type Card = { name: string; note: string; price: number; url: string; specs: Spec[] };
const find = <T extends { id: string }>(list: T[], id: string) => list.find((p) => p.id === id) as T;

const mc = (id: string): Card => { const p = inRegion(find(catalog.mcBudget, id), "India"); return { name: p.name, note: "Games · Minecraft · Noida, India", price: p.price, url: orderUrl(p, "India"), specs: [["location", "Location", "Noida, India"], ["ram", "Memory", p.ram], ["cpu", "CPU", `${p.cpu} · Intel Xeon`], ["storage", "Storage", p.nvme], ["shield", "Protection", "DDoS Protection"]] }; };
const pal = (id: string): Card => { const p = find(catalog.palworldPlans, id); return { name: p.name, note: `Games · Palworld · ${p.location}`, price: p.price, url: orderUrl(p), specs: [["location", "Location", p.location], ["ram", "Memory", p.ram], ["cpu", "CPU", p.cpu.includes(p.cpuModel) ? p.cpu : `${p.cpu} · ${p.cpuModel}`], ["storage", "Storage", p.storage], ["shield", "Protection", "DDoS Protection"]] }; };
const fivem = (id: string): Card => { const p = find(catalog.roleplayPlans, id); return { name: p.name, note: `Games · ${p.game} · ${p.location}`, price: p.price, url: orderUrl(p), specs: [["location", "Location", p.location], ["ram", "Memory", p.ram], ["cpu", "CPU", p.cpu.includes(p.cpuModel) ? p.cpu : `${p.cpu} · ${p.cpuModel}`], ["storage", "Storage", p.storage], ["shield", "Protection", "DDoS Protection"]] }; };
const bot = (id: string): Card => { const p = find(catalog.botPlans, id); return { name: p.name, note: `Bot hosting · ${p.location}`, price: p.price, url: orderUrl(p), specs: [["location", "Location", p.location], ["ram", "Memory", p.ram], ["cpu", "CPU", `${p.cpu} · ${p.cpuModel}`], ["storage", "Storage", p.storage]] }; };
const rdp = (id: string): Card => { const p = find(catalog.rdpPlans, id); return { name: p.name, note: p.location, price: p.price, url: orderUrl(p), specs: [["location", "Location", p.location], ["ram", "Memory", p.ram], ["cpu", "CPU", `${p.vCores} vCores · Intel Xeon`], ["storage", "Storage", p.storage]] }; };

const TABS: { label: string; more: string; cards: Card[] }[] = [
  { label: "Games", more: "/game-hosting", cards: [mc("mc-sprout"), pal("pal-starter-in"), fivem("fivem-starter-in")] },
  { label: "Bots", more: "/bot-hosting", cards: [bot("bot-1"), bot("bot-2"), bot("bot-3")] },
  { label: "Windows RDP", more: "/rdp-hosting", cards: [rdp("rdp-xs"), rdp("rdp-s"), rdp("rdp-m")] },
];

export default function PopularPlans() {
  const { formatPrice } = useCurrency();
  const [tab, setTab] = useState(0);
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-extrabold sm:text-4xl">Order in <span className="serif-it font-normal">one click</span></h2>
      </div>
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {TABS.map((t, i) => (
          <button key={t.label} type="button" aria-pressed={i === tab} onClick={() => setTab(i)} className={`rounded-full px-4 py-2 text-sm font-semibold ${i === tab ? "btn-lime" : "card-clean"}`}>{t.label}</button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {TABS[tab].cards.map((c) => (
          <div key={c.name} className="card-clean flex flex-col rounded-3xl p-6">
            <h3 className="text-lg font-bold">{c.name}</h3>
            <p className="text-xs text-[var(--muted)]">{c.note}</p>
            <p className="mt-3 text-3xl font-extrabold">{formatPrice(c.price)}<span className="text-xs font-normal text-[var(--muted)]">/month</span></p>
            <PlanSpecs specs={c.specs} />
            <a href={c.url} target="_blank" rel="noopener noreferrer" className="btn-lime mt-5 block rounded-xl py-2.5 text-center text-xs font-bold">Order Now ↗</a>
          </div>
        ))}
      </div>
      <p className="mt-6 text-center text-sm"><Link href={TABS[tab].more} className="font-bold hover:underline">See all {TABS[tab].label} plans →</Link></p>
    </section>
  );
}
