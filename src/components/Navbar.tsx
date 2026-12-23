"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { CurrencyCode, useCurrency } from "../context/CurrencyContext";

type Item = { href: string; label: string; desc: string };

const MENUS: { label: string; items: Item[] }[] = [
  {
    label: "Game servers",
    items: [
      { href: "/minecraft-hosting", label: "Minecraft", desc: "Java and Bedrock in India and Dubai" },
      { href: "/rust-hosting", label: "Rust", desc: "Oxide and uMod support" },
      { href: "/game-hosting/palworld", label: "Palworld", desc: "Survival servers with more memory" },
      { href: "/game-hosting/cs2", label: "Counter-Strike 2", desc: "CS2 and Source engine games" },
      { href: "/game-hosting/fivem", label: "FiveM", desc: "GTA V roleplay servers" },
      { href: "/game-hosting", label: "All games", desc: "Browse all 19 supported games" },
    ],
  },
  {
    label: "Hosting",
    items: [
      { href: "/vps", label: "Cloud VPS", desc: "Root access in five countries" },
      { href: "/vds-hosting", label: "India VDS", desc: "Dedicated CPU cores" },
      { href: "/rdp-hosting", label: "Windows RDP", desc: "Remote desktop with admin access" },
      { href: "/bot-hosting", label: "Discord bots", desc: "Node.js, Python, Java and Go" },
      { href: "/webhosting", label: "Websites", desc: "PHP, Node.js and static sites" },
    ],
  },
  {
    label: "Resources",
    items: [
      { href: "/guides", label: "Guides", desc: "Set up and tune your server" },
      { href: "/support", label: "Support", desc: "Help center, tickets and Discord" },
      { href: "/locations", label: "Locations", desc: "Six countries and what runs there" },
      { href: "/games", label: "Games and software", desc: "Everything you can install" },
      { href: "/blog", label: "Blog", desc: "Choosing plans and hardware" },
      { href: "https://status.treemchost.pro", label: "Server status", desc: "What is online right now" },
    ],
  },
];

const ext = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

export default function Navbar() {
  const pathname = usePathname();
  const { currency, setCurrency, currencies, symbols } = useCurrency();
  const [mobile, setMobile] = useState(false);
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    setMobile(false);
    setOpen(null);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(null);
      setMobile(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggleTheme = () => {
    const d = document.documentElement;
    const dark = !d.classList.contains("dark");
    d.classList.toggle("dark", dark);
    try {
      localStorage.setItem("treemc_theme", dark ? "dark" : "light");
    } catch {}
  };

  const currencySelect = (id: string, cls: string) => (
    <select id={id} aria-label="Currency" value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)} className={`field ${cls}`}>
      {currencies.map((c) => (
        <option key={c} value={c}>{symbols[c].trim()} {c}</option>
      ))}
    </select>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex min-h-[44px] shrink-0 items-center gap-2.5">
          <img width="32" height="32" src="/treemc-icon.png" alt="" className="h-8 w-8 object-contain" />
          <span className="text-base font-semibold tracking-tight">TreeMC Host</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center lg:flex">
          {MENUS.map((m) => {
            const isOpen = open === m.label;
            const current = m.items.some((i) => i.href === pathname);
            return (
              <div
                key={m.label}
                className="relative"
                onMouseEnter={() => setOpen(m.label)}
                onMouseLeave={() => setOpen(null)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(null);
                }}
              >
                <button type="button" aria-expanded={isOpen} onClick={() => setOpen(m.label)} className={`flex min-h-[44px] items-center gap-1 px-3 text-sm font-medium hover:text-[var(--ink)] ${current || isOpen ? "text-[var(--ink)]" : "text-[var(--muted)]"}`}>
                  {m.label}
                  <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
                {isOpen && (
                  <div className="absolute left-0 top-full w-80 pt-2">
                    <ul className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-2 shadow-lg">
                      {m.items.map((i) => (
                        <li key={i.href}>
                          <Link href={i.href} {...ext(i.href)} onClick={() => setOpen(null)} className="block rounded-lg px-3 py-2.5 hover:bg-[var(--surface)]">
                            <span className="block text-sm font-medium">{i.label}</span>
                            <span className="block text-sm text-[var(--muted)]">{i.desc}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
          <Link href="/pricing" className={`flex min-h-[44px] items-center px-3 text-sm font-medium hover:text-[var(--ink)] ${pathname === "/pricing" ? "text-[var(--ink)]" : "text-[var(--muted)]"}`}>Pricing</Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {currencySelect("treemc-currency", "hidden !px-2.5 sm:block")}
          <button type="button" aria-label="Switch between dark and light mode" onClick={toggleTheme} className="flex h-11 w-11 items-center justify-center rounded-lg text-[var(--muted)] hover:text-[var(--ink)]">
            <Sun className="hidden h-5 w-5 dark:block" aria-hidden="true" />
            <Moon className="h-5 w-5 dark:hidden" aria-hidden="true" />
          </button>
          <a href="https://billing.treemchost.pro" target="_blank" rel="noopener noreferrer" className="btn btn-secondary hidden sm:inline-flex">Client login</a>
          <button type="button" aria-label="Menu" aria-expanded={mobile} onClick={() => setMobile((v) => !v)} className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border)] lg:hidden">
            {mobile ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobile && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[var(--border)] px-4 pb-6 lg:hidden">
          {MENUS.map((m) => (
            <details key={m.label} className="group border-b border-[var(--border)]">
              <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between font-medium [&::-webkit-details-marker]:hidden">
                {m.label}
                <ChevronDown className="h-5 w-5 text-[var(--muted)] transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <ul className="pb-3">
                {m.items.map((i) => (
                  <li key={i.href}>
                    <Link href={i.href} {...ext(i.href)} onClick={() => setMobile(false)} className="flex min-h-[44px] items-center text-[var(--muted)] hover:text-[var(--ink)]">{i.label}</Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
          <Link href="/pricing" onClick={() => setMobile(false)} className="flex min-h-[52px] items-center border-b border-[var(--border)] font-medium">Pricing</Link>
          <div className="mt-5 grid gap-3">
            {currencySelect("treemc-currency-mobile", "w-full sm:hidden")}
            <a href="https://billing.treemchost.pro" target="_blank" rel="noopener noreferrer" className="btn btn-secondary w-full">Client login</a>
          </div>
        </div>
      )}
    </header>
  );
}
