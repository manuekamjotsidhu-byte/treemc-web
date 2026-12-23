"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import PlanSpecs from "../../src/components/PlanSpecs";
import PlanSelectorGrid, { formatCpuSpec } from "../../src/components/PlanSelectorGrid";
import { inRegion, orderUrl } from "../../src/lib/order";
import catalog from "../../src/data/catalog.json";
import { useCurrency } from "../../src/context/CurrencyContext";
import VpsExplorer, { VpsConfigurator } from "../../src/components/VpsExplorer";
import MinecraftPlanFinder from "../../src/components/MinecraftPlanFinder";
import gamePlans from "../../src/data/game-plans.json";

// game-plans.json holds the products that exist in billing, one list per game.
const games = gamePlans as Record<string, any[]>;
const withGame = (key: string, game: string) => games[key].map((p) => ({ ...p, game }));
const FPS_PLANS = [
  ...withGame("cs2", "Counter-Strike 2"),
  ...withGame("l4d2", "Left 4 Dead 2"),
  ...(catalog.fpsPlans as any[]).map((p) => ({ ...p, game: p.games, url: orderUrl(p) })),
];
const SURVIVAL_PLANS = [
  ...withGame("valheim", "Valheim"), ...withGame("terraria", "Terraria"), ...withGame("project-zomboid", "Project Zomboid"),
  ...withGame("v-rising", "V Rising"), ...withGame("satisfactory", "Satisfactory"), ...withGame("factorio", "Factorio"), ...withGame("unturned", "Unturned"),
];
const ROLEPLAY_PLANS = [...withGame("fivem", "FiveM GTA RP"), ...withGame("beammp", "BeamNG.drive MP")];

type Tab = "common" | "vps" | "games" | "rdp" | "bot" | "web" | "vds" | "calculator";
type GameSub = "minecraft" | "palworld" | "rust" | "fps" | "survival" | "roleplay";

interface SpecItem {
  icon: "cpu" | "ram" | "storage" | "network" | "shield" | "globe" | "runtime";
  text: string;
}

function specLabel({ icon, text }: SpecItem) {
  if (/backup/i.test(text) && icon !== "shield") return "Backups";
  return { cpu: "CPU", ram: "Memory", storage: "Storage", network: "Network", shield: "Included", globe: "Location", runtime: "Runtime" }[icon];
}

function PricingPlanCard({
  name,
  badge,
  subtitle,
  price,
  specs,
  featured = false,
  topTag,
  ctaLabel = "Order Now ↗",
  href,
}: {
  name: string;
  badge: string;
  subtitle: string;
  price: number;
  specs: SpecItem[];
  featured?: boolean;
  topTag?: string;
  ctaLabel?: string;
  href?: string;
}) {
  const { formatPrice } = useCurrency();

  return (
    <div
      className={`rv relative card-clean flex flex-col justify-between rounded-3xl p-6 transition hover:-translate-y-0.5 ${
        featured ? "border-2 border-[var(--lime)] shadow-lg" : ""
      }`}
    >
      {topTag && (
        <span className="btn-lime absolute -top-3 left-5 rounded-full px-3 py-0.5 text-[11px] font-bold shadow-sm">
          {topTag}
        </span>
      )}
      <div>
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-bold">{name}</h3>
          <span className="shrink-0 rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--muted)]">
            {badge}
          </span>
        </div>
        <p className="mt-1 text-xs text-[var(--muted)]">{subtitle}</p>

        <div className="mt-4 flex items-baseline gap-1">
          <span className="text-3xl font-extrabold tracking-tight">{formatPrice(price)}</span>
          <span className="text-xs text-[var(--muted)]">/month</span>
        </div>

        <PlanSpecs specs={specs.map((spec) => [spec.icon === "globe" ? "network" : spec.icon, specLabel(spec), spec.text])} />
      </div>

      <a
        href={href || catalog.billingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-5 block w-full rounded-xl py-2.5 text-center text-xs font-bold transition ${
          featured
            ? "btn-lime"
            : "border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-950"
        }`}
      >
        {ctaLabel}
      </a>
    </div>
  );
}

const COMMON_PLANS: {
  id: string;
  name: string;
  badge: string;
  subtitle: string;
  price: number;
  featured?: boolean;
  topTag?: string;
  specs: SpecItem[];
  pageHref: string;
  orderHref: string;
}[] = [
  {
    id: "common-mc",
    orderHref: orderUrl(catalog.mcBudget.find((p) => p.id === "mc-sprout"), "India"),
    name: "Sprout",
    badge: "Games · Minecraft",
    subtitle: "India (Noida) · Java & Bedrock",
    price: 89,
    featured: true,
    topTag: "Entry plan",
    pageHref: "/game-hosting#minecraft",
    specs: [
      { icon: "cpu", text: "100% vCPU (Intel® Xeon®)" },
      { icon: "ram", text: "2 GB RAM" },
      { icon: "storage", text: "8 GB NVMe SSD" },
      { icon: "network", text: "1 Backup" },
      { icon: "shield", text: "DDoS Protection" },
      { icon: "runtime", text: "Pterodactyl Panel + SFTP" },
    ],
  },
  {
    id: "common-bot",
    orderHref: orderUrl(catalog.botPlans.find((p) => p.id === "bot-1")),
    name: "BOT 1",
    badge: "Bot Hosting",
    subtitle: "24/7 Pterodactyl Bot Runtime",
    price: 49,
    pageHref: "/bot-hosting",
    specs: [
      { icon: "cpu", text: "50% vCPU" },
      { icon: "ram", text: "1 GB RAM" },
      { icon: "storage", text: "5 GB NVMe SSD" },
      { icon: "runtime", text: "Node.js / Python / Go" },
      { icon: "shield", text: "DDoS Protection" },
    ],
  },
  {
    id: "common-web",
    orderHref: orderUrl(catalog.webPlans.find((p) => p.id === "web-starter")),
    name: "Starter Web",
    badge: "Web Hosting",
    subtitle: "Pterodactyl Panel · NVMe",
    price: 59,
    pageHref: "/webhosting",
    specs: [
      { icon: "cpu", text: "100% vCPU" },
      { icon: "ram", text: "1 GB RAM" },
      { icon: "storage", text: "10 GB NVMe SSD" },
      { icon: "shield", text: "2 Databases · 2 Backups" },
      { icon: "runtime", text: "Pterodactyl Panel" },
    ],
  },
  {
    id: "common-vps",
    orderHref: orderUrl(catalog.vpsPlans.find((p) => p.id === "in-xeon-xs")),
    name: "India Standard XS",
    badge: "Cloud VPS",
    subtitle: "India · Intel® Xeon® Standard",
    price: 359,
    pageHref: "/vps",
    specs: [
      { icon: "cpu", text: "2 vCores" },
      { icon: "ram", text: "6 GB ECC RAM" },
      { icon: "storage", text: "50 GB NVMe SSD" },
      { icon: "network", text: "1 Gbps Port" },
      { icon: "shield", text: "DDoS Protection" },
    ],
  },
  {
    id: "common-vds",
    orderHref: orderUrl(catalog.vdsPlans.find((p) => p.id === "vds-xeon-l")),
    name: "Intel® Xeon® VDS - L",
    badge: "India VDS",
    subtitle: "India (Noida / Delhi) · Dedicated",
    price: 1699,
    pageHref: "/vds-hosting",
    specs: [
      { icon: "cpu", text: "6 Dedicated vCores" },
      { icon: "ram", text: "16 GB ECC RAM" },
      { icon: "storage", text: "150 GB NVMe SSD" },
      { icon: "network", text: "1 Gbps Premium" },
      { icon: "shield", text: "DDoS Protection" },
    ],
  },
  {
    id: "common-rdp",
    orderHref: orderUrl(catalog.rdpPlans.find((p) => p.id === "rdp-xs")),
    name: "India - RDP XS",
    badge: "Windows RDP",
    subtitle: "India (Noida) · Windows Server",
    price: 685,
    pageHref: "/rdp-hosting",
    specs: [
      { icon: "cpu", text: "4 vCores (Intel® Xeon®)" },
      { icon: "ram", text: "8 GB ECC RAM" },
      { icon: "storage", text: "80 GB NVMe SSD" },
      { icon: "network", text: "Unmetered 1 Gbps" },
      { icon: "shield", text: "Full Admin + DDoS Protection" },
    ],
  },
];

export default function PricingPage() {
  const [tab, setTab] = useState<Tab>("common");
  const [gameSub, setGameSub] = useState<GameSub>("minecraft");
  const [vdsFamily, setVdsFamily] = useState<"xeon-vds" | "epyc-vds">("xeon-vds");

  const tabs: { id: Tab; label: string }[] = [
    { id: "common", label: "Common Plans" },
    { id: "games", label: "Game Hosting" },
    { id: "bot", label: "Bot Hosting" },
    { id: "web", label: "Web Hosting" },
    { id: "vps", label: "Cloud VPS" },
    { id: "vds", label: "India VDS" },
    { id: "rdp", label: "Windows RDP" },
    { id: "calculator", label: "Plan Calculator" },
  ];

  const gameSubs: { id: GameSub; label: string }[] = [
    { id: "minecraft", label: "Minecraft" },
    { id: "palworld", label: "Palworld" },
    { id: "rust", label: "Rust" },
    { id: "fps", label: "CS2 & Source" },
    { id: "survival", label: "Survival & Sandbox" },
    { id: "roleplay", label: "FiveM & Roleplay" },
  ];

  const minecraftPlans = [
    ...catalog.mcBudget.map((p) => ({
      ...inRegion(p, "India"),
      badge: "Intel® Xeon®",
      subtitle: "India (Noida) · Java & Bedrock",
      href: orderUrl(p, "India"),
    })),
    ...catalog.mcPerf.map((p) => ({
      ...inRegion(p, "India"),
      badge: "AMD EPYC™",
      subtitle: "India (Noida / Delhi) · High-Clock",
      href: orderUrl(p, "India"),
    })),
    ...catalog.mcRyzen.map((p) => ({
      ...p,
      badge: "Ryzen 9 9950X",
      subtitle: "India (Delhi) · Java & Bedrock",
      href: orderUrl(p, "India"),
    })),
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-8 text-center">
        <span className="inline-block rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1 text-xs font-semibold text-[var(--muted)]">
          Entry plans
        </span>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-5xl">
          Start small, <span className="serif-it font-normal">scale when ready</span>
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[var(--muted)]">
          Compare entry plans for Minecraft, bots, web, Cloud VPS, India VDS and Windows RDP, or pick a category below for every tier.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-[var(--muted)]">
          {["DDoS protection", "99.99% uptime target", "Full control panel", "24/7 Discord support", "Instant setup"].map((pill) => (
            <span
              key={pill}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1"
            >
              <Check className="h-3 w-3 text-emerald-500" />
              {pill}
            </span>
          ))}
        </div>
      </div>

      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              tab === t.id
                ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                : "border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "common" && (
        <div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {COMMON_PLANS.map((p) => (
              <PricingPlanCard
                key={p.id}
                name={p.name}
                badge={p.badge}
                subtitle={p.subtitle}
                price={p.price}
                featured={p.featured}
                topTag={p.topTag}
                specs={p.specs}
                href={p.orderHref}
              />
            ))}
          </div>
          <p className="mt-8 text-center text-xs text-[var(--muted)]">
            Need higher RAM or custom cores? Pick a service tab above or check our{" "}
            <Link href="/vps" className="font-semibold text-[var(--ink)] underline">
              full VPS catalog
            </Link>
            .
          </p>
        </div>
      )}

      {tab === "vps" && <VpsExplorer />}

      {tab === "games" && (
        <div>
          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {gameSubs.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setGameSub(g.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  gameSub === g.id ? "btn-lime" : "card-clean text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>

          {gameSub === "minecraft" && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {minecraftPlans.map((p) => (
                <PricingPlanCard
                  key={p.id}
                  name={p.name}
                  badge={p.badge}
                  subtitle={p.subtitle}
                  href={p.href}
                  price={p.price}
                  specs={[
                    { icon: "cpu", text: p.cpu },
                    { icon: "ram", text: `${p.ram} RAM` },
                    { icon: "storage", text: p.nvme },
                    { icon: "network", text: p.backups === 1 ? "1 Backup" : `${p.backups} Backups` },
                    { icon: "shield", text: "DDoS Protection" },
                  ]}
                />
              ))}
            </div>
          )}

          {gameSub === "palworld" && (
            <PlanSelectorGrid
              plans={games.palworld}
              gridClassName="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
              renderCard={(p: any) => (
                <PricingPlanCard
                  key={p.id}
                  name={p.name}
                  badge={p.location}
                  subtitle="Palworld Dedicated Server"
                  href={p.url}
                  price={p.price}
                  specs={[
                    { icon: "cpu", text: formatCpuSpec(p.cpu, p.cpuModel) },
                    { icon: "ram", text: p.ram },
                    { icon: "storage", text: p.storage },
                    { icon: "shield", text: "DDoS Protection" },
                  ]}
                />
              )}
            />
          )}

          {gameSub === "rust" && (
            <PlanSelectorGrid
              plans={catalog.rustPlans as any[]}
              gridClassName="grid gap-5 sm:grid-cols-2"
              renderCard={(p: any) => (
                <PricingPlanCard
                  key={p.id}
                  name={p.name}
                  badge={p.location}
                  subtitle="Oxide / uMod Ready"
                  href={orderUrl(p)}
                  price={p.price}
                  specs={[
                    { icon: "cpu", text: formatCpuSpec(p.cpu, p.cpuModel) },
                    { icon: "ram", text: p.ram },
                    { icon: "storage", text: p.storage },
                    { icon: "shield", text: "DDoS Protection" },
                  ]}
                />
              )}
            />
          )}

          {gameSub === "fps" && (
            <PlanSelectorGrid
              plans={FPS_PLANS}
              gridClassName="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
              renderCard={(p: any) => (
                <PricingPlanCard
                  key={p.id}
                  name={p.name}
                  badge={p.location}
                  subtitle={p.game}
                  href={p.url}
                  price={p.price}
                  specs={[
                    { icon: "cpu", text: formatCpuSpec(p.cpu, p.cpuModel) },
                    { icon: "ram", text: p.ram },
                    { icon: "storage", text: p.storage },
                    { icon: "shield", text: "DDoS Protection" },
                  ]}
                />
              )}
            />
          )}

          {gameSub === "survival" && (
            <PlanSelectorGrid
              plans={SURVIVAL_PLANS}
              gridClassName="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
              renderCard={(p: any) => (
                <PricingPlanCard
                  key={p.id}
                  name={p.name}
                  badge={p.location}
                  subtitle={p.game}
                  href={p.url}
                  price={p.price}
                  specs={[
                    { icon: "cpu", text: formatCpuSpec(p.cpu, p.cpuModel) },
                    { icon: "ram", text: p.ram },
                    { icon: "storage", text: p.storage },
                    { icon: "shield", text: "DDoS Protection" },
                  ]}
                />
              )}
            />
          )}

          {gameSub === "roleplay" && (
            <PlanSelectorGrid
              plans={ROLEPLAY_PLANS}
              gridClassName="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
              renderCard={(p: any) => (
                <PricingPlanCard
                  key={p.id}
                  name={p.name}
                  badge={p.location}
                  subtitle={p.game}
                  href={p.url}
                  price={p.price}
                  specs={[
                    { icon: "cpu", text: formatCpuSpec(p.cpu, p.cpuModel) },
                    { icon: "ram", text: p.ram },
                    { icon: "storage", text: p.storage },
                    { icon: "shield", text: "DDoS Protection" },
                  ]}
                />
              )}
            />
          )}
        </div>
      )}

      {tab === "rdp" && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {catalog.rdpPlans.map((p) => (
            <PricingPlanCard
              key={p.id}
              name={p.name}
              badge={p.location}
              subtitle="Intel® Xeon® Windows Server RDP"
              href={orderUrl(p)}
              price={p.price}
              specs={[
                { icon: "cpu", text: `${p.vCores} vCores · Intel Xeon` },
                { icon: "ram", text: p.ram },
                { icon: "storage", text: p.storage },
                { icon: "network", text: p.bandwidth },
                { icon: "shield", text: "Full Admin + DDoS Protection" },
              ]}
            />
          ))}
        </div>
      )}

      {tab === "bot" && (
        <PlanSelectorGrid
          plans={catalog.botPlans}
          gridClassName="grid gap-5 sm:grid-cols-3"
          renderCard={(p) => (
            <PricingPlanCard
              key={p.id}
              name={p.name}
              badge={p.location}
              subtitle={`Pterodactyl Bot Runtime · ${p.cpuModel}`}
              href={orderUrl(p)}
              price={p.price}
              specs={[
                { icon: "cpu", text: formatCpuSpec(p.cpu, p.cpuModel) },
                { icon: "ram", text: p.ram },
                { icon: "storage", text: p.storage },
                { icon: "runtime", text: p.runtime },
                { icon: "shield", text: "DDoS Protection" },
              ]}
            />
          )}
        />
      )}

      {tab === "web" && (
        <div className="mx-auto max-w-3xl">
          <PlanSelectorGrid
            plans={catalog.webPlans}
            gridClassName="grid gap-5 sm:grid-cols-2"
            renderCard={(p) => (
              <PricingPlanCard
                key={p.id}
                name={p.name}
                badge={p.location}
                subtitle={`Pterodactyl Panel · ${p.cpuModel}`}
                href={orderUrl(p)}
                price={p.price}
                specs={[
                  { icon: "cpu", text: formatCpuSpec(p.cpu, p.cpuModel) },
                  { icon: "ram", text: p.ram },
                  { icon: "storage", text: p.storage },
                  { icon: "shield", text: p.databases + " · " + p.backups },
                  { icon: "runtime", text: p.panel },
                ]}
              />
            )}
          />
        </div>
      )}

      {tab === "vds" && (
        <div className="space-y-8">
          <div className="flex justify-center">
            <div className="card-clean inline-flex rounded-2xl p-1">
              <button
                type="button"
                onClick={() => setVdsFamily("xeon-vds")}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  vdsFamily === "xeon-vds" ? "btn-lime" : "text-[var(--muted)]"
                }`}
              >
                <img width="16" height="16" loading="lazy" decoding="async" src="/cpu/intel.png" alt="Intel Xeon" className="h-4 w-4 rounded-sm object-contain" />
                Intel® Xeon® VDS
              </button>
              <button
                type="button"
                onClick={() => setVdsFamily("epyc-vds")}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  vdsFamily === "epyc-vds" ? "btn-lime" : "text-[var(--muted)]"
                }`}
              >
                <img width="16" height="16" loading="lazy" decoding="async" src="/cpu/epyc.png" alt="AMD EPYC" className="h-4 w-4 rounded-sm object-contain" />
                AMD EPYC™ VDS
              </button>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {catalog.vdsPlans
              .filter((p: any) => p.family === vdsFamily)
              .map((p: any) => (
                <PricingPlanCard
                  key={p.id}
                  name={p.name}
                  badge={p.location}
                  subtitle={p.familyLabel}
                  href={orderUrl(p)}
              price={p.price}
                  specs={[
                    { icon: "cpu", text: p.vCores },
                    { icon: "ram", text: `${p.ram} ECC RAM` },
                    { icon: "storage", text: `${p.storage} NVMe SSD` },
                    { icon: "network", text: p.bandwidth },
                    { icon: "shield", text: "DDoS Protection" },
                  ]}
                />
              ))}
          </div>
        </div>
      )}

      {tab === "calculator" && (
        <div className="space-y-10">
          <MinecraftPlanFinder />
          <VpsConfigurator />
        </div>
      )}
    </div>
  );
}
