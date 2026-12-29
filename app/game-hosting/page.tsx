"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Gamepad2, Monitor, Search, Smartphone } from "lucide-react";
import { GAMES_CATALOG, type GameType, type Platform } from "../../src/data/games";
import { useCurrency } from "../../src/context/CurrencyContext";
import PageIntro from "../../src/components/PageIntro";
import { CtaBanner } from "../../src/components/ServiceDetails";

type PlatformFilter = "all" | Platform;
type TypeFilter = "all" | GameType;
type SortBy = "popular" | "price-asc" | "price-desc" | "name";

export default function GameHostingPage() {
  const { formatPrice } = useCurrency();
  const [platform, setPlatform] = useState<PlatformFilter>("all");
  const [gameType, setGameType] = useState<TypeFilter>("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortBy>("popular");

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

  return (
    <div>
      <PageIntro
        kicker="Game hosting"
        title={<>Browse our <span className="serif-it font-normal">game catalog</span></>}
        text="Pick a game to view dedicated plans, locations and instant deployment options."
      />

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

        {filteredGames.length === 0 ? (
          <div className="card-clean rounded-3xl p-10 text-center text-sm text-[var(--muted)]">
            No games matched your filter. Try clearing the search or switching platform.
          </div>
        ) : (
          <div key={`${platform}-${gameType}-${sortBy}`} className="swap-kids grid gap-4 md:grid-cols-2">
            {filteredGames.map((g) => {
              const isPhoto = g.img.endsWith(".jpg") || g.img.endsWith(".webp");
              return (
                <div key={g.id} className="card-clean flex flex-col overflow-hidden rounded-3xl p-4 sm:flex-row sm:items-stretch sm:gap-4 transition hover:-translate-y-0.5">
                  <div className="relative h-32 w-full shrink-0 overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-900/70 sm:h-auto sm:w-40">
                    <img
                      width={400}
                      height={240}
                      src={g.img}
                      alt={`${g.name} server hosting`}
                      loading="lazy"
                      decoding="async"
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
                      <Link
                        href={`/game-hosting/${g.id}`}
                        className="btn-lime inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold"
                      >
                        Deploy <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <CtaBanner />
    </div>
  );
}
