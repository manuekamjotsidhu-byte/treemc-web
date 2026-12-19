"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Gamepad2, Monitor, Search, Smartphone } from "lucide-react";
import catalog from "../../src/data/catalog.json";
import { useCurrency } from "../../src/context/CurrencyContext";
import PageIntro from "../../src/components/PageIntro";
import PlanSpecs from "../../src/components/PlanSpecs";
import { CtaBanner } from "../../src/components/ServiceDetails";
import { MC_CPUS, inRegion, orderUrl } from "../../src/lib/order";

type Platform = "all" | "PC" | "Mobile" | "Console";
type GameType = "all" | "minecraft" | "survival" | "fps" | "roleplay";
type SortBy = "popular" | "price-asc" | "price-desc" | "name";

interface GameCard {
  id: string;
  name: string;
  desc: string;
  img: string;
  type: Exclude<GameType, "all">;
  platforms: Exclude<Platform, "all">[];
  startingPrice: number;
  popularity: number;
  planSection: "minecraft" | "palworld" | "rust" | "fps" | "survival" | "roleplay";
  directUrl?: string;
}

const GAMES_CATALOG: GameCard[] = [
  {
    id: "minecraft",
    name: "Minecraft",
    desc: "Deploy Java & Bedrock editions with Paper, Purpur, Fabric, Forge, Velocity & crossplay.",
    img: "/software/paper.png",
    type: "minecraft",
    platforms: ["PC", "Mobile", "Console"],
    startingPrice: 89,
    popularity: 100,
    planSection: "minecraft",
  },
  {
    id: "fivem",
    name: "GTA V FiveM",
    desc: "Host custom RP communities with txAdmin, high tickrate support, and DDoS protection.",
    img: "/software/fivem.png",
    type: "roleplay",
    platforms: ["PC"],
    startingPrice: 279,
    popularity: 95,
    planSection: "roleplay",
    directUrl: orderUrl((catalog.roleplayPlans as any[])[0]),
  },
  {
    id: "palworld",
    name: "Palworld",
    desc: "High-RAM capacity tuned for 32-player co-op worlds and automated SteamCMD updates.",
    img: "/software/palworld.jpg",
    type: "survival",
    platforms: ["PC", "Console"],
    startingPrice: 349,
    popularity: 92,
    planSection: "palworld",
  },
  {
    id: "rust",
    name: "Rust",
    desc: "Brutal PvP survival with enterprise DDoS protection, uMod/Oxide support, and wipe tools.",
    img: "/software/rust.webp",
    type: "survival",
    platforms: ["PC"],
    startingPrice: 349,
    popularity: 90,
    planSection: "rust",
  },
  {
    id: "cs2",
    name: "Counter-Strike 2 (CS2)",
    desc: "Dedicated Source 2 competitive & practice servers with low-latency routing and workshop maps.",
    img: "/software/cs2.jpg",
    type: "fps",
    platforms: ["PC"],
    startingPrice: 249,
    popularity: 88,
    planSection: "fps",
    directUrl: orderUrl((catalog.fpsPlans as any[]).find((p) => p.id === "cs2-starter-in")),
  },
  {
    id: "valheim",
    name: "Valheim",
    desc: "Norse co-op survival with seamless crossplay across Steam and Xbox plus world persistence.",
    img: "/software/valheim.jpg",
    type: "survival",
    platforms: ["PC", "Console"],
    startingPrice: 219,
    popularity: 84,
    planSection: "survival",
    directUrl: orderUrl((catalog.survivalPlans as any[]).find((p) => p.id === "valheim-in")),
  },
  {
    id: "terraria",
    name: "Terraria / tModLoader",
    desc: "2D sandbox adventure with TShock & tModLoader support, instant setup, and 24/7 uptime.",
    img: "/software/terraria.jpg",
    type: "survival",
    platforms: ["PC", "Mobile", "Console"],
    startingPrice: 119,
    popularity: 82,
    planSection: "survival",
    directUrl: orderUrl((catalog.survivalPlans as any[]).find((p) => p.id === "terraria-in")),
  },
  {
    id: "ark",
    name: "ARK: Survival Evolved",
    desc: "Dinosaur survival worlds with cluster support, Steam Workshop mods, and NVMe storage.",
    img: "/software/ark.jpg",
    type: "survival",
    platforms: ["PC", "Console"],
    startingPrice: 219,
    popularity: 80,
    planSection: "fps",
  },
  {
    id: "zomboid",
    name: "Project Zomboid",
    desc: "Hardcore isometric zombie survival with Steam Workshop integration and custom sandbox presets.",
    img: "/software/zomboid.jpg",
    type: "survival",
    platforms: ["PC"],
    startingPrice: 349,
    popularity: 78,
    planSection: "survival",
    directUrl: orderUrl((catalog.survivalPlans as any[]).find((p) => p.id === "zomboid-in")),
  },
  {
    id: "vrising",
    name: "V Rising",
    desc: "Vampire survival with fast-paced action combat, castle building, and low-latency servers.",
    img: "/software/vrising.jpg",
    type: "survival",
    platforms: ["PC", "Console"],
    startingPrice: 379,
    popularity: 76,
    planSection: "survival",
    directUrl: orderUrl((catalog.survivalPlans as any[]).find((p) => p.id === "vrising-in")),
  },
  {
    id: "satisfactory",
    name: "Satisfactory",
    desc: "Co-op 3D factory building optimization with dedicated high-clock cores and auto-saves.",
    img: "/software/satisfactory.jpg",
    type: "survival",
    platforms: ["PC"],
    startingPrice: 379,
    popularity: 74,
    planSection: "survival",
    directUrl: orderUrl((catalog.survivalPlans as any[]).find((p) => p.id === "satisfactory-in")),
  },
  {
    id: "factorio",
    name: "Factorio",
    desc: "Automated factory multiplayer with low tick-time overhead and instant mod syncing.",
    img: "/software/factorio.jpg",
    type: "survival",
    platforms: ["PC"],
    startingPrice: 219,
    popularity: 70,
    planSection: "survival",
    directUrl: orderUrl((catalog.survivalPlans as any[]).find((p) => p.id === "factorio-in")),
  },
  {
    id: "unturned",
    name: "Unturned",
    desc: "Zombie survival sandbox with RocketMod / OpenMod support and Steam Workshop maps.",
    img: "/software/unturned.jpg",
    type: "survival",
    platforms: ["PC"],
    startingPrice: 219,
    popularity: 68,
    planSection: "survival",
    directUrl: orderUrl((catalog.survivalPlans as any[]).find((p) => p.id === "unturned-in")),
  },
  {
    id: "gmod",
    name: "Garry's Mod",
    desc: "DarkRP, TTT, and sandbox servers with FastDL and Steam Workshop collection support.",
    img: "/software/gmod.jpg",
    type: "fps",
    platforms: ["PC"],
    startingPrice: 219,
    popularity: 66,
    planSection: "fps",
  },
  {
    id: "l4d2",
    name: "Left 4 Dead 2",
    desc: "Co-op campaign and Versus servers with SourceMod plugin support.",
    img: "/software/l4d2.jpg",
    type: "fps",
    platforms: ["PC"],
    startingPrice: 219,
    popularity: 64,
    planSection: "fps",
    directUrl: orderUrl((catalog.fpsPlans as any[]).find((p) => p.id === "l4d2-in")),
  },
  {
    id: "csgo",
    name: "Counter-Strike: GO",
    desc: "Classic 128-tick Source engine shooter server with SourceMod & GOTV support.",
    img: "/software/cs.jpg",
    type: "fps",
    platforms: ["PC"],
    startingPrice: 219,
    popularity: 62,
    planSection: "fps",
  },
  {
    id: "tf2",
    name: "Team Fortress 2",
    desc: "Community MvM, Jump, and casual rotation servers with instant SourceMod setup.",
    img: "/software/tf2.jpg",
    type: "fps",
    platforms: ["PC"],
    startingPrice: 219,
    popularity: 60,
    planSection: "fps",
  },
  {
    id: "insurgency",
    name: "Insurgency",
    desc: "Tactical Source-engine FPS dedicated server with custom theater & coop configs.",
    img: "/software/insurgency.jpg",
    type: "fps",
    platforms: ["PC"],
    startingPrice: 219,
    popularity: 56,
    planSection: "fps",
  },
  {
    id: "beammp",
    name: "BeamMP (BeamNG.drive)",
    desc: "Multiplayer soft-body physics driving servers with custom vehicle & map mods.",
    img: "/software/beammp.jpg",
    type: "roleplay",
    platforms: ["PC"],
    startingPrice: 219,
    popularity: 54,
    planSection: "roleplay",
    directUrl: orderUrl((catalog.roleplayPlans as any[]).find((p) => p.id === "beammp-in")),
  },
];

export default function GameHostingPage() {
  const { formatPrice } = useCurrency();
  const [platform, setPlatform] = useState<Platform>("all");
  const [gameType, setGameType] = useState<GameType>("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortBy>("popular");

  const [activePlanTab, setActivePlanTab] = useState<"minecraft" | "palworld" | "rust" | "fps" | "survival" | "roleplay">("minecraft");
  const [mcRegion, setMcRegion] = useState<"India" | "Dubai">("India");
  const [mcCpu, setMcCpu] = useState<"xeon" | "epyc" | "ryzen">("xeon");

  const filteredGames = useMemo(() => {
    const q = search.trim().toLowerCase();
    return GAMES_CATALOG.filter((g) => {
      if (platform !== "all" && !g.platforms.includes(platform)) return false;
      if (gameType !== "all" && g.type !== gameType) return false;
      if (q && !g.name.toLowerCase().includes(q) && !g.desc.toLowerCase().includes(q)) return false;
      return true;
    }).sort((a, b) => {
      if (sortBy === "price-asc") return a.startingPrice - b.startingPrice;
      if (sortBy === "price-desc") return b.startingPrice - a.startingPrice;
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return b.popularity - a.popularity;
    });
  }, [platform, gameType, search, sortBy]);

  const typeCounts = useMemo(
    () => ({
      all: GAMES_CATALOG.length,
      minecraft: GAMES_CATALOG.filter((g) => g.type === "minecraft").length,
      survival: GAMES_CATALOG.filter((g) => g.type === "survival").length,
      fps: GAMES_CATALOG.filter((g) => g.type === "fps").length,
      roleplay: GAMES_CATALOG.filter((g) => g.type === "roleplay").length,
    }),
    []
  );

  const mcPlans = (mcCpu === "xeon" ? catalog.mcBudget : mcCpu === "epyc" ? catalog.mcPerf : catalog.mcRyzen).map((p) => inRegion(p, mcRegion));

  const jumpToPlans = (section: GameCard["planSection"]) => {
    setActivePlanTab(section);
    document.getElementById("plans")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      <PageIntro
        kicker="Game hosting"
        title={<>Browse our <span className="serif-it font-normal">game catalog</span></>}
        text="Minecraft, Palworld, Rust, Counter-Strike 2, FiveM, Valheim, Terraria and more on one instant Pterodactyl panel."
      />

      {/* Catalog Controls & Grid */}
      <section className="mx-auto max-w-6xl px-4 pt-4 sm:px-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", label: "View All", icon: null },
                { id: "PC", label: "PC", icon: Monitor },
                { id: "Mobile", label: "Mobile", icon: Smartphone },
                { id: "Console", label: "Console", icon: Gamepad2 },
              ] as const
            ).map((p) => {
              const Icon = p.icon;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPlatform(p.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    platform === p.id
                      ? "btn-lime"
                      : "card-clean text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {Icon && <Icon className="h-3.5 w-3.5" />}
                  {p.label}
                </button>
              );
            })}
          </div>

          <span className="text-xs font-semibold text-[var(--muted)]">
            Showing <strong className="text-[var(--ink)]">{filteredGames.length}</strong> of {GAMES_CATALOG.length} games
          </span>
        </div>

        {/* Search + Sort */}
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search games..."
              aria-label="Search games"
              className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] py-2.5 pl-10 pr-4 text-xs font-medium text-[var(--ink)] outline-none placeholder:text-[var(--muted)] focus:border-blue-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="game-sort" className="text-xs font-semibold text-[var(--muted)]">Sort:</label>
            <select
              id="game-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortBy)}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--ink)] outline-none cursor-pointer"
            >
              <option value="popular">Most Popular</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name: A–Z</option>
            </select>
          </div>
        </div>

        {/* Type Filter Pills with Counts */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-semibold text-[var(--muted)]">Browse by type:</span>
          {(
            [
              { id: "all", label: "All Games", count: typeCounts.all },
              { id: "minecraft", label: "Minecraft", count: typeCounts.minecraft },
              { id: "survival", label: "Survival & Sandbox", count: typeCounts.survival },
              { id: "fps", label: "Shooters & Source", count: typeCounts.fps },
              { id: "roleplay", label: "Roleplay & Racing", count: typeCounts.roleplay },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setGameType(t.id)}
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                gameType === t.id
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                  : "card-clean text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              <span>{t.label}</span>
              <span className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                gameType === t.id
                  ? "bg-white/20 text-white dark:bg-slate-900/15 dark:text-slate-950"
                  : "bg-slate-500/10 text-[var(--muted)]"
              }`}>
                {t.count}
              </span>
            </button>
          ))}
        </div>

        {/* Game Cards Grid */}
        {filteredGames.length === 0 ? (
          <div className="card-clean rounded-3xl p-10 text-center text-sm text-[var(--muted)]">
            No games matched your filter. Try clearing the search or switching platform.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {filteredGames.map((g) => {
              const isPhoto = g.img.endsWith(".jpg") || g.img.endsWith(".webp");
              return (
                <div key={g.id} className="card-clean flex flex-col overflow-hidden rounded-3xl p-4 sm:flex-row sm:items-stretch sm:gap-4 transition hover:-translate-y-0.5">
                  <div className="relative h-32 w-full shrink-0 overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-900/70 sm:h-auto sm:w-40">
                    <img
                      src={g.img}
                      alt={g.name}
                      loading="lazy"
                      className={`h-full w-full ${isPhoto ? "object-cover" : "object-contain p-5"}`}
                    />
                  </div>
                  <div className="mt-3 flex flex-1 flex-col justify-between sm:mt-0">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-base font-extrabold text-[var(--ink)]">{g.name}</h3>
                        <span className="shrink-0 rounded-full border border-[var(--border)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                          {g.platforms.join(" · ")}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">{g.desc}</p>
                    </div>
                    <div className="mt-4 flex items-end justify-between gap-3 pt-2 border-t border-[var(--border)]">
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">Starting at</span>
                        <span className="text-lg font-extrabold text-[var(--ink)]">{formatPrice(g.startingPrice)}</span>
                        <span className="text-xs text-[var(--muted)]">/mo</span>
                      </div>
                      {g.directUrl ? (
                        <a
                          href={g.directUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-lime inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold"
                        >
                          Deploy <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => jumpToPlans(g.planSection)}
                          className="btn-lime inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold"
                        >
                          Deploy <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Detailed Plans by Game Subcategory */}
      <section id="plans" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-16 sm:px-6">
        <div className="mb-6 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Detailed game plans</span>
          <h2 className="mt-1 text-3xl font-extrabold sm:text-4xl">Choose your <span className="serif-it font-normal">server tier</span></h2>
        </div>

        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {(
            [
              { id: "minecraft", label: "Minecraft" },
              { id: "palworld", label: "Palworld" },
              { id: "rust", label: "Rust" },
              { id: "fps", label: "CS2 & Source" },
              { id: "survival", label: "Survival & Sandbox" },
              { id: "roleplay", label: "FiveM & Roleplay" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActivePlanTab(t.id)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                activePlanTab === t.id ? "btn-lime" : "card-clean text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {activePlanTab === "minecraft" && (
          <div id="minecraft">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-[var(--muted)]">
                Java &amp; Bedrock crossplay.{" "}
                <Link href="/minecraft-hosting" className="font-semibold text-[var(--ink)] underline">Open Minecraft plan finder →</Link>
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <div className="card-clean inline-flex rounded-2xl p-1">
                  {(["India", "Dubai"] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => {
                        setMcRegion(r);
                        if (!(MC_CPUS[r] as readonly string[]).includes(mcCpu)) setMcCpu("xeon");
                      }}
                      className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                        mcRegion === r ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950" : "text-[var(--muted)]"
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
                <div className="card-clean inline-flex rounded-2xl p-1">
                  <button type="button" onClick={() => setMcCpu("xeon")} className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${mcCpu === "xeon" ? "btn-lime" : "text-[var(--muted)]"}`}>Intel Xeon</button>
                  <button type="button" onClick={() => setMcCpu("epyc")} className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${mcCpu === "epyc" ? "btn-lime" : "text-[var(--muted)]"}`}>AMD EPYC</button>
                  {mcRegion === "India" && (
                    <button type="button" onClick={() => setMcCpu("ryzen")} className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${mcCpu === "ryzen" ? "btn-lime" : "text-[var(--muted)]"}`}>Ryzen 9 9950X</button>
                  )}
                </div>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {mcPlans.slice(0, 6).map((p: any) => (
                <div key={p.id} className="card-clean flex flex-col rounded-3xl p-6">
                  <h3 className="text-lg font-bold">{p.name}</h3>
                  <p className="mt-0.5 text-xs text-[var(--muted)]">{mcRegion} · Java &amp; Bedrock</p>
                  <p className="mt-3 text-3xl font-extrabold">{formatPrice(p.price)}<span className="text-xs font-normal text-[var(--muted)]">/month</span></p>
                  <PlanSpecs specs={[["ram", "Memory", p.ram], ["cpu", "CPU", p.cpu], ["storage", "Storage", p.nvme], ["shield", "Backups", `${p.backups} Offsite Backups`]]} />
                  <a href={orderUrl(p, mcRegion)} target="_blank" rel="noopener noreferrer" className="btn-lime mt-5 block rounded-xl py-2.5 text-center text-xs font-bold">Order Now ↗</a>
                </div>
              ))}
            </div>
          </div>
        )}

        {activePlanTab === "palworld" && (
          <div id="palworld" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {(catalog.palworldPlans as any[]).map((p) => (
              <div key={p.id} className="card-clean flex flex-col rounded-3xl p-6">
                <h3 className="text-lg font-bold">{p.name}</h3>
                <p className="mt-0.5 text-xs text-[var(--muted)]">{p.region} · SteamCMD</p>
                <p className="mt-3 text-3xl font-extrabold">{formatPrice(p.price)}<span className="text-xs font-normal text-[var(--muted)]">/month</span></p>
                <PlanSpecs specs={[["ram", "Memory", p.ram], ["cpu", "CPU", p.cpu], ["storage", "Storage", p.storage], ["shield", "Protection", "DDoS Protection"]]} />
                <a href={orderUrl(p)} target="_blank" rel="noopener noreferrer" className="btn-lime mt-5 block rounded-xl py-2.5 text-center text-xs font-bold">Order Now ↗</a>
              </div>
            ))}
          </div>
        )}

        {activePlanTab === "rust" && (
          <div id="rust" className="grid gap-5 sm:grid-cols-2">
            {(catalog.rustPlans as any[]).map((p) => (
              <div key={p.id} className="card-clean flex flex-col rounded-3xl p-6">
                <h3 className="text-lg font-bold">{p.name}</h3>
                <p className="mt-3 text-3xl font-extrabold">{formatPrice(p.price)}<span className="text-xs font-normal text-[var(--muted)]">/month</span></p>
                <PlanSpecs specs={[["ram", "Memory", p.ram], ["cpu", "CPU", p.cpu], ["storage", "Storage", p.storage], ["shield", "Protection", "DDoS Protection"]]} />
                <a href={orderUrl(p)} target="_blank" rel="noopener noreferrer" className="btn-lime mt-5 block rounded-xl py-2.5 text-center text-xs font-bold">Order Now ↗</a>
              </div>
            ))}
          </div>
        )}

        {activePlanTab === "fps" && (
          <div id="fps" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(catalog.fpsPlans as any[]).map((p) => (
              <div key={p.id} className="card-clean flex flex-col rounded-3xl p-6">
                <h3 className="text-lg font-bold">{p.name}</h3>
                <p className="mt-3 text-3xl font-extrabold">{formatPrice(p.price)}<span className="text-xs font-normal text-[var(--muted)]">/month</span></p>
                <PlanSpecs specs={[["ram", "Memory", p.ram], ["cpu", "CPU", p.cpu], ["storage", "Storage", p.storage], ["runtime", "Games", p.games], ["shield", "Protection", "DDoS Protection"]]} />
                <a href={orderUrl(p)} target="_blank" rel="noopener noreferrer" className="btn-lime mt-5 block rounded-xl py-2.5 text-center text-xs font-bold">Order Now ↗</a>
              </div>
            ))}
          </div>
        )}

        {activePlanTab === "survival" && (
          <div id="survival" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(catalog.survivalPlans as any[]).map((p) => (
              <div key={p.id} className="card-clean flex flex-col rounded-3xl p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold">{p.name}</h3>
                  <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--muted)]">{p.region}</span>
                </div>
                <p className="mt-3 text-3xl font-extrabold">{formatPrice(p.price)}<span className="text-xs font-normal text-[var(--muted)]">/month</span></p>
                <PlanSpecs specs={[["ram", "Memory", p.ram], ["cpu", "CPU", p.cpu], ["storage", "Storage", p.storage], ["runtime", "Game", p.game], ["shield", "Protection", "DDoS Protection"]]} />
                <a href={orderUrl(p)} target="_blank" rel="noopener noreferrer" className="btn-lime mt-5 block rounded-xl py-2.5 text-center text-xs font-bold">Order Now ↗</a>
              </div>
            ))}
          </div>
        )}

        {activePlanTab === "roleplay" && (
          <div id="roleplay" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {(catalog.roleplayPlans as any[]).map((p) => (
              <div key={p.id} className="card-clean flex flex-col rounded-3xl p-6">
                <h3 className="text-lg font-bold">{p.name}</h3>
                <p className="mt-0.5 text-xs text-[var(--muted)]">{p.game} · {p.region}</p>
                <p className="mt-3 text-3xl font-extrabold">{formatPrice(p.price)}<span className="text-xs font-normal text-[var(--muted)]">/month</span></p>
                <PlanSpecs specs={[["ram", "Memory", p.ram], ["cpu", "CPU", p.cpu], ["storage", "Storage", p.storage], ["shield", "Protection", "DDoS Protection"]]} />
                <a href={orderUrl(p)} target="_blank" rel="noopener noreferrer" className="btn-lime mt-5 block rounded-xl py-2.5 text-center text-xs font-bold">Order Now ↗</a>
              </div>
            ))}
          </div>
        )}
      </section>

      <CtaBanner />
    </div>
  );
}
