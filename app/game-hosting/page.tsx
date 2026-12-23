"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { GAMES_CATALOG, type GameEntry, type GameType, type Platform } from "../../src/data/games";
import { useCurrency } from "../../src/context/CurrencyContext";
import PageIntro from "../../src/components/PageIntro";
import CtaBanner from "../../src/components/CtaBanner";

type SortBy = "popular" | "price-asc" | "price-desc" | "name";

const TYPES: { id: "all" | GameType; label: string }[] = [
  { id: "all", label: "All games" },
  { id: "minecraft", label: "Minecraft" },
  { id: "survival", label: "Survival and sandbox" },
  { id: "fps", label: "Shooters" },
  { id: "roleplay", label: "Roleplay and racing" },
];

const lowest = (g: GameEntry) => (g.plans.length ? Math.min(...g.plans.map((p) => p.price)) : g.startingPrice);

export default function GameHostingPage() {
  const { formatPrice } = useCurrency();
  const [platform, setPlatform] = useState<"all" | Platform>("all");
  const [gameType, setGameType] = useState<"all" | GameType>("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortBy>("popular");

  const games = useMemo(() => {
    const q = search.trim().toLowerCase();
    return GAMES_CATALOG.filter((g) => (platform === "all" || g.platforms.includes(platform)) && (gameType === "all" || g.type === gameType) && `${g.name} ${g.desc}`.toLowerCase().includes(q)).sort((a, b) => {
      if (sortBy === "price-asc") return lowest(a) - lowest(b);
      if (sortBy === "price-desc") return lowest(b) - lowest(a);
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return b.popularity - a.popularity;
    });
  }, [platform, gameType, search, sortBy]);

  const reset = () => {
    setPlatform("all");
    setGameType("all");
    setSearch("");
  };

  return (
    <>
      <PageIntro title="Game server hosting" text={`${GAMES_CATALOG.length} games, in India and Dubai. Pick one to see its plans.`} />
      <section className="section">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Type of game">
          {TYPES.map((t) => (
            <button key={t.id} type="button" aria-pressed={gameType === t.id} onClick={() => setGameType(t.id)} className="choice">{t.label}</button>
          ))}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
          <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search games" aria-label="Search games" className="field w-full" />
          <select aria-label="Platform" value={platform} onChange={(e) => setPlatform(e.target.value as "all" | Platform)} className="field">
            <option value="all">Any platform</option>
            <option value="PC">PC</option>
            <option value="Mobile">Mobile</option>
            <option value="Console">Console</option>
          </select>
          <select aria-label="Sort games" value={sortBy} onChange={(e) => setSortBy(e.target.value as SortBy)} className="field">
            <option value="popular">Most popular</option>
            <option value="price-asc">Lowest price</option>
            <option value="price-desc">Highest price</option>
            <option value="name">Name</option>
          </select>
        </div>
        <p className="mb-4 mt-6 text-sm text-[var(--muted)]" aria-live="polite">Showing {games.length} of {GAMES_CATALOG.length} games</p>

        {games.length === 0 ? (
          <div className="card-clean rounded-xl p-8">
            <p className="font-medium">No game matches these filters.</p>
            <button type="button" onClick={reset} className="btn btn-secondary mt-4">Clear filters</button>
          </div>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {games.map((g) => {
              const photo = /\.(jpg|webp)$/.test(g.img);
              return (
                <li key={g.id}>
                  <Link href={`/game-hosting/${g.id}`} className="card-clean group flex h-full flex-col overflow-hidden rounded-xl">
                    <img width={400} height={190} src={g.img} alt="" loading="lazy" decoding="async" className={`aspect-[2/1] w-full border-b border-[var(--border)] bg-[var(--surface)] ${photo ? "object-cover" : "object-contain p-6"}`} />
                    <div className="flex flex-1 flex-col p-5">
                      <h2 className="text-lg tracking-tight group-hover:text-[var(--accent)]">{g.name}</h2>
                      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[var(--muted)]">{g.desc}</p>
                      <p className="mt-5 flex items-baseline justify-between gap-3 text-sm text-[var(--muted)]">
                        <span>From <span className="font-semibold tabular-nums text-[var(--ink)]">{formatPrice(lowest(g))}</span> a month</span>
                        <span>{g.platforms.join(", ")}</span>
                      </p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>
      <CtaBanner />
    </>
  );
}
