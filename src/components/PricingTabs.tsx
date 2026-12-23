"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import catalog from "../data/catalog.json";
import gamePlans from "../data/game-plans.json";
import { useCurrency } from "../context/CurrencyContext";
import { inRegion, orderUrl } from "../lib/order";
import { MINECRAFT_PLANS } from "../lib/minecraft-plans";
import MinecraftPlanFinder from "./MinecraftPlanFinder";
import PlanCard from "./PlanCard";
import PlanPicker, { shortName, type PickerPlan } from "./PlanPicker";
import VdsPlans from "./VdsPlans";
import VpsExplorer, { VpsConfigurator } from "./VpsExplorer";

// game-plans.json holds the products that exist in billing, one list per game.
const games = gamePlans as unknown as Record<string, PickerPlan[]>;
const withGame = (key: string, sub: string): PickerPlan[] => games[key].map((p) => ({ ...p, sub }));

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "games", label: "Games" },
  { id: "bot", label: "Bots" },
  { id: "web", label: "Websites" },
  { id: "vps", label: "Cloud VPS" },
  { id: "vds", label: "India VDS" },
  { id: "rdp", label: "Windows RDP" },
  { id: "finder", label: "Plan finder" },
] as const;
type Tab = (typeof TABS)[number]["id"];

const GAME_GROUPS: { label: string; plans: PickerPlan[] }[] = [
  { label: "Minecraft", plans: MINECRAFT_PLANS },
  { label: "Palworld", plans: withGame("palworld", "Palworld") },
  { label: "Rust", plans: catalog.rustPlans.map((p) => ({ ...p, sub: "Rust" })) },
  { label: "CS2 and Source", plans: [...withGame("cs2", "Counter-Strike 2"), ...withGame("l4d2", "Left 4 Dead 2"), ...(catalog.fpsPlans as (PickerPlan & { games: string })[]).map((p) => ({ ...p, sub: p.games }))] },
  { label: "Survival and sandbox", plans: [...withGame("valheim", "Valheim"), ...withGame("terraria", "Terraria"), ...withGame("project-zomboid", "Project Zomboid"), ...withGame("v-rising", "V Rising"), ...withGame("satisfactory", "Satisfactory"), ...withGame("factorio", "Factorio"), ...withGame("unturned", "Unturned")] },
  { label: "Roleplay and racing", plans: [...withGame("fivem", "FiveM"), ...withGame("beammp", "BeamNG.drive multiplayer")] },
];

const cheapest = <T,>(list: readonly T[], price: (x: T) => number) => list.reduce((a, b) => (price(b) < price(a) ? b : a));

const mc = inRegion(catalog.mcBudget[0], "India");
const game = cheapest(GAME_GROUPS.slice(1).flatMap((g) => g.plans), (p) => p.price);
const rust = cheapest(catalog.rustPlans, (p) => p.price);
const bot = cheapest(catalog.botPlans, (p) => p.price);
const web = cheapest(catalog.webPlans, (p) => p.price);
const vps = cheapest(catalog.vpsPlans, (p) => p.expectedSellingPrice);
const vds = cheapest(catalog.vdsPlans, (p) => p.price);
const rdp = cheapest(catalog.rdpPlans, (p) => p.price);

/** The smallest plan of each service, read from the plan data. */
const ENTRY: { service: string; name: string; specs: string; price: number; url: string; tab: Tab }[] = [
  { service: "Minecraft", name: `${mc.name}, India`, specs: `${mc.ram}, ${mc.cpu}, ${mc.nvme}`, price: mc.price, url: orderUrl(mc, "India"), tab: "games" },
  { service: game.sub ?? "Games", name: `${shortName(game.name)}, ${game.country ?? game.location}`, specs: `${game.ram}, ${game.cpu}, ${game.storage}`, price: game.price, url: game.url ?? orderUrl(game), tab: "games" },
  { service: "Rust", name: `${shortName(rust.name)}, ${rust.country}`, specs: `${rust.ram}, ${rust.cpu}, ${rust.storage}`, price: rust.price, url: orderUrl(rust), tab: "games" },
  { service: "Discord bots", name: `${bot.name}, ${bot.country}`, specs: `${bot.ram}, ${bot.cpu}, ${bot.storage}`, price: bot.price, url: orderUrl(bot), tab: "bot" },
  { service: "Websites", name: `${web.name}, ${web.country}`, specs: `${web.ram}, ${web.cpu}, ${web.storage}`, price: web.price, url: orderUrl(web), tab: "web" },
  { service: "Cloud VPS", name: `${vps.name}, ${vps.location}`, specs: `${vps.ram} RAM, ${vps.vCores} vCores, ${vps.storage} NVMe`, price: vps.expectedSellingPrice, url: orderUrl(vps), tab: "vps" },
  { service: "India VDS", name: vds.name, specs: `${vds.ram} RAM, ${vds.vCores}, ${vds.storage} NVMe`, price: vds.price, url: orderUrl(vds), tab: "vds" },
  { service: "Windows RDP", name: rdp.name, specs: `${rdp.ram}, ${rdp.vCores} vCores, ${rdp.storage}`, price: rdp.price, url: orderUrl(rdp), tab: "rdp" },
];

export default function PricingTabs() {
  const { formatPrice } = useCurrency();
  const [tab, setTab] = useState<Tab>("overview");
  const [group, setGroup] = useState(0);

  // /pricing#vps opens on that service
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (TABS.some((t) => t.id === id)) setTab(id as Tab);
  }, []);

  const open = (id: Tab) => {
    setTab(id);
    window.history.replaceState(null, "", id === "overview" ? window.location.pathname : `#${id}`);
  };

  return (
    <>
      <div role="group" aria-label="Service" className="mb-10 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button key={t.id} type="button" aria-pressed={tab === t.id} onClick={() => open(t.id)} className="choice">{t.label}</button>
        ))}
      </div>

      {tab === "overview" && (
        <>
          <h2 className="h2">The smallest plan of each service</h2>
          <ul className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {ENTRY.map((e) => (
              <li key={e.service} className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 py-5 sm:grid-cols-[1.2fr_1.6fr_5.5rem_5.5rem_8rem]">
                <div>
                  <h3 className="text-lg font-semibold">{e.service}</h3>
                  <p className="text-sm text-[var(--muted)]">{e.name}</p>
                </div>
                <p className="order-3 col-span-2 text-sm text-[var(--muted)] sm:order-none sm:col-span-1">{e.specs}</p>
                <p className="text-right text-xl font-semibold tabular-nums tracking-tight">{formatPrice(e.price)}</p>
                <button type="button" onClick={() => open(e.tab)} aria-label={`See all ${e.service} plans`} className="link order-4 min-h-[44px] text-left sm:order-none sm:px-3">All plans</button>
                <a href={e.url} target="_blank" rel="noopener noreferrer" aria-label={`Order ${e.name}`} className="btn btn-secondary order-5 sm:order-none">Order now</a>
              </li>
            ))}
          </ul>
        </>
      )}

      {tab === "games" && (
        <>
          <div role="group" aria-label="Game" className="mb-8 flex flex-wrap gap-2">
            {GAME_GROUPS.map((g, i) => (
              <button key={g.label} type="button" aria-pressed={i === group} onClick={() => setGroup(i)} className="choice">{g.label}</button>
            ))}
          </div>
          <PlanPicker key={group} plans={GAME_GROUPS[group].plans} />
        </>
      )}
      {tab === "bot" && <PlanPicker plans={catalog.botPlans} />}
      {tab === "web" && <PlanPicker plans={catalog.webPlans} />}
      {tab === "vps" && <VpsExplorer />}
      {tab === "vds" && <VdsPlans />}
      {tab === "rdp" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {catalog.rdpPlans.map((p) => (
            <PlanCard key={p.id} name={p.name} price={p.price} href={orderUrl(p)} specs={[["cpu", "CPU", `${p.vCores} vCores`], ["ram", "Memory", p.ram], ["storage", "Storage", p.storage], ["network", "Network", p.bandwidth]]} />
          ))}
        </div>
      )}
      {tab === "finder" && (
        <div className="space-y-20">
          <MinecraftPlanFinder />
          <VpsConfigurator />
        </div>
      )}

      <p className="mt-10 text-sm text-[var(--muted)]">
        Every plan includes DDoS protection. We aim for a 99.99% uptime target; the <Link href="/sla" className="link">SLA</Link> sets out what we guarantee.
      </p>
    </>
  );
}
