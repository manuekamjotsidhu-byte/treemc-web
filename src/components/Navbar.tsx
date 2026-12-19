"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bot, ChevronDown, Cloud, Cpu, Gamepad2, Globe, LogIn, Menu, Monitor, Moon, Server, Shield, Sun, X } from "lucide-react";
import { CurrencyCode, useCurrency } from "../context/CurrencyContext";

type NavItem = { href: string; label: string; desc: string; icon: React.ComponentType<{ className?: string }>; external?: boolean };
type NavCategory = { id: "games" | "hosting" | "important" | "legal"; label: string; icon: React.ComponentType<{ className?: string }>; items: NavItem[] };

const NAV_CATEGORIES: NavCategory[] = [
  {
    id: "games",
    label: "Game Hosting",
    icon: Gamepad2,
    items: [
      { href: "/game-hosting", label: "All Game Servers", desc: "Unified panel for every supported game.", icon: Gamepad2 },
      { href: "/game-hosting#minecraft", label: "Minecraft", desc: "Java & Bedrock servers in India & Dubai.", icon: Gamepad2 },
      { href: "/game-hosting#palworld", label: "Palworld", desc: "High-RAM SteamCMD survival servers.", icon: Gamepad2 },
      { href: "/game-hosting#rust", label: "Rust", desc: "Oxide / uMod ready dedicated wipe nodes.", icon: Gamepad2 },
      { href: "/game-hosting#fps", label: "CS2 & Source Games", desc: "CS2, CS:GO, GMod, TF2 & Left 4 Dead 2.", icon: Gamepad2 },
      { href: "/game-hosting#survival", label: "Survival & Sandbox", desc: "Valheim, Terraria, Zomboid, V Rising & more.", icon: Gamepad2 },
      { href: "/game-hosting#roleplay", label: "FiveM & Roleplay", desc: "GTA V FiveM RP and BeamMP servers.", icon: Gamepad2 },
    ],
  },
  {
    id: "hosting",
    label: "Hosting Services",
    icon: Server,
    items: [
      { href: "/vps", label: "Cloud VPS", desc: "Intel Xeon, AMD EPYC & Ryzen across 5 countries.", icon: Cloud },
      { href: "/vds-hosting", label: "VDS Hosting", desc: "Dedicated CPU cores in Noida & Delhi.", icon: Cpu },
      { href: "/rdp-hosting", label: "Windows VPS (RDP)", desc: "Windows Remote Desktop with admin access.", icon: Monitor },
      { href: "/bot-hosting", label: "Bot Hosting", desc: "24/7 Discord bot runtimes & Lavalink.", icon: Bot },
      { href: "/webhosting", label: "Web Hosting", desc: "Fast NVMe web hosting on Pterodactyl Panel.", icon: Globe },
    ],
  },
  {
    id: "important",
    label: "Important",
    icon: Globe,
    items: [
      { href: "/pricing", label: "Pricing", desc: "Compare plans across every category.", icon: Server },
      { href: "/locations", label: "Locations", desc: "India, Dubai, Singapore, Germany, USA & Canada.", icon: Globe },
      { href: "/games", label: "Games & Software", desc: "Browse all supported eggs and runtimes.", icon: Gamepad2 },
      { href: "/guides", label: "Guides", desc: "Setup and optimization tutorials.", icon: Globe },
      { href: "/blog", label: "Blog", desc: "Benchmarks, updates and hosting guides.", icon: Globe },
      { href: "/support", label: "Support", desc: "Help center, tickets and Discord.", icon: Shield },
      { href: "https://status.treemchost.pro", label: "Network Status", desc: "Live uptime and node monitoring.", icon: Server, external: true },
    ],
  },
  {
    id: "legal",
    label: "Legal",
    icon: Shield,
    items: [
      { href: "/terms", label: "Terms of Service", desc: "Service agreement & billing rules.", icon: Shield },
      { href: "/privacy", label: "Privacy Policy", desc: "How we handle & secure your data.", icon: Shield },
      { href: "/refund-policy", label: "Refund Policy", desc: "Eligibility & refund conditions.", icon: Shield },
      { href: "/sla", label: "Uptime SLA", desc: "Uptime guarantee & credits.", icon: Shield },
      { href: "/aup", label: "Acceptable Use", desc: "Permitted workloads & rules.", icon: Shield },
    ],
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const { currency, setCurrency, currencies, symbols } = useCurrency();
  const [open, setOpen] = useState(false);
  const [mobCat, setMobCat] = useState<NavCategory["id"] | null>("games");
  const [activeDd, setActiveDd] = useState<NavCategory["id"] | null>(null);
  const [dark, setDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark") || localStorage.getItem("treemc_theme") === "dark";
    setDark(isDark);
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    const d = document.documentElement;
    d.classList.toggle("dark", next);
    d.style.backgroundColor = next ? "#080c14" : "#f6f7f9";
    d.style.colorScheme = next ? "dark" : "light";
    localStorage.setItem("treemc_theme", next ? "dark" : "light");
  };

  const navLinkCls = (href: string) =>
    `rounded-full px-3 py-1.5 text-sm font-medium transition whitespace-nowrap ${
      pathname === href || (href !== "/" && pathname.startsWith(href))
        ? "bg-slate-900/10 text-[var(--ink)] font-semibold dark:bg-white/15"
        : "text-[var(--muted)] hover:text-[var(--ink)]"
    }`;

  return (
    <div className={`sticky z-50 px-2.5 sm:px-6 transition-all duration-200 ${scrolled ? "top-2" : "top-3"}`}>
      <header className={`mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/95 px-3 py-2 sm:px-4 backdrop-blur-xl transition-shadow duration-200 ${scrolled ? "shadow-xl shadow-slate-900/10" : "shadow-md shadow-slate-900/5"}`}>
        <Link href="/" className="flex items-center gap-2 shrink-0 pl-1">
          <span className="relative inline-flex">
            <img width="28" height="28" src="/treemc-icon.png" alt="TreeMC" className="h-7 w-7 rounded-lg object-contain" />
            <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute -top-2.5 -right-2 h-5 w-5 rotate-12 drop-shadow-sm">
              <path d="M4 15 C6 7, 13 4, 19 8 L17 15 Z" fill="#dc2626" />
              <rect x="3" y="14" width="16" height="3.5" rx="1.75" fill="#ffffff" />
              <circle cx="19.5" cy="8.5" r="2.2" fill="#ffffff" />
            </svg>
          </span>
          <span className="text-base font-extrabold tracking-tight">
            <span>Tree</span><span className="text-blue-600 dark:text-blue-400">MC</span>
          </span>
        </Link>

        <nav className="hidden xl:flex items-center gap-0.5">
          <Link href="/" className={navLinkCls("/")}>Home</Link>

          {NAV_CATEGORIES.map((cat) => {
            const CatIcon = cat.icon;
            const isOpen = activeDd === cat.id;
            return (
              <div
                key={cat.id}
                className="relative"
                onMouseEnter={() => setActiveDd(cat.id)}
                onMouseLeave={() => setActiveDd(null)}
              >
                <button
                  type="button"
                  onClick={() => setActiveDd((v) => (v === cat.id ? null : cat.id))}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-[var(--muted)] transition hover:text-[var(--ink)] whitespace-nowrap"
                >
                  <CatIcon className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                  {cat.label}
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>

                {isOpen && (
                  <div className={`absolute ${cat.id === "legal" ? "right-0" : "left-0"} top-full pt-2.5 ${cat.items.length > 5 ? "w-[540px]" : "w-80"} animate-[fadeDown_0.16s_ease-out]`}>
                    <div className={`card-clean grid ${cat.items.length > 5 ? "grid-cols-2" : "grid-cols-1"} gap-1.5 rounded-3xl p-3 shadow-2xl`}>
                      {cat.items.map((item) => {
                        const Icon = item.icon;
                        const inner = (
                          <>
                            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-900/5 text-blue-600 transition group-hover:bg-[var(--lime)] group-hover:text-[var(--lime-ink)] dark:bg-white/10 dark:text-blue-400">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <div className="text-xs font-bold text-[var(--ink)]">{item.label}</div>
                              <div className="mt-0.5 text-[11px] leading-snug text-[var(--muted)]">{item.desc}</div>
                            </div>
                          </>
                        );
                        return item.external ? (
                          <a
                            key={item.href}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setActiveDd(null)}
                            className="group flex items-start gap-3 rounded-2xl p-2.5 transition hover:bg-slate-900/5 dark:hover:bg-white/5"
                          >
                            {inner}
                          </a>
                        ) : (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setActiveDd(null)}
                            className="group flex items-start gap-3 rounded-2xl p-2.5 transition hover:bg-slate-900/5 dark:hover:bg-white/5"
                          >
                            {inner}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <select
            id="treemc-currency"
            aria-label="Select currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
            className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-2 py-1.5 text-[11px] sm:text-xs font-semibold outline-none cursor-pointer"
          >
            {currencies.map((c) => (
              <option key={c} value={c}>
                {symbols[c].trim()} {c}
              </option>
            ))}
          </select>

          <button
            type="button"
            aria-label="Toggle theme"
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] transition hover:bg-slate-500/10"
          >
            <Sun className="hidden h-3.5 w-3.5 dark:block" />
            <Moon className="block h-3.5 w-3.5 dark:hidden" />
          </button>

          <a
            href="https://billing.treemchost.pro"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950"
          >
            <LogIn className="h-3.5 w-3.5" />
            Client Login
          </a>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex xl:hidden h-10 w-10 items-center justify-center rounded-full border border-[var(--border)]"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {open && (
        <div className="mx-auto mt-2 max-h-[82dvh] max-w-6xl overflow-y-auto rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-2xl xl:hidden animate-[fadeDown_0.16s_ease-out]">
          <div className="divide-y divide-[var(--border)]">
            {NAV_CATEGORIES.map((cat) => {
              const CatIcon = cat.icon;
              const isOpen = mobCat === cat.id;
              return (
                <div key={cat.id} className="py-1.5 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => setMobCat((v) => (v === cat.id ? null : cat.id))}
                    className="flex min-h-[46px] w-full items-center justify-between px-2 py-2 text-xs font-bold uppercase tracking-wider text-[var(--ink)]"
                  >
                    <span className="flex items-center gap-3">
                      <CatIcon className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      {cat.label}
                    </span>
                    <ChevronDown className={`h-4 w-4 text-[var(--muted)] transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  {isOpen && (
                    <div className="mt-1 mb-2 grid grid-cols-1 gap-1 pl-2 sm:grid-cols-2">
                      {cat.items.map((item) => {
                        const Icon = item.icon;
                        return item.external ? (
                          <a
                            key={item.href}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setOpen(false)}
                            className="flex min-h-[42px] items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-semibold text-[var(--muted)] hover:bg-slate-500/10 hover:text-[var(--ink)]"
                          >
                            <Icon className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                            <span>{item.label}</span>
                          </a>
                        ) : (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className="flex min-h-[42px] items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-semibold text-[var(--muted)] hover:bg-slate-500/10 hover:text-[var(--ink)]"
                          >
                            <Icon className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                            <span>{item.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
            {currencies.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCurrency(c)}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  currency === c
                    ? "bg-blue-600/15 text-blue-600 border border-blue-500/40 dark:text-blue-400"
                    : "border border-[var(--border)] bg-[var(--bg)] text-[var(--muted)]"
                }`}
              >
                <span>{symbols[c].trim()}</span>
                <span>{c}</span>
              </button>
            ))}
          </div>

          <div className="mt-4 flex gap-2">
            <a
              href="https://billing.treemchost.pro"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lime flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-2xl py-2.5 text-xs font-bold"
            >
              <LogIn className="h-4 w-4" />
              Client Login
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
