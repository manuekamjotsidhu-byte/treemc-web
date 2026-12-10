"use client";

import { flushSync } from "react-dom";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bot, ChevronDown, Cloud, Cpu, Gamepad2, Globe, Menu, Monitor, Moon, Shield, Sun, X } from "lucide-react";
import { CurrencyCode, useCurrency } from "../context/CurrencyContext";

const SERVICE_ITEMS = [
  { href: "/minecraft-hosting", label: "Minecraft Hosting", desc: "Java & Bedrock servers in India & Dubai.", icon: Gamepad2 },
  { href: "/game-hosting", label: "Rust & Source Games", desc: "Rust, GMod, TF2, ARK and more.", icon: Gamepad2 },
  { href: "/bot-hosting", label: "Bot Hosting", desc: "Discord bots and Lavalink, always on.", icon: Bot },
  { href: "/webhosting", label: "Web Hosting", desc: "Fast NVMe web hosting on Pterodactyl Panel.", icon: Globe },
  { href: "/vps", label: "VPS Hosting", desc: "Intel Xeon, AMD EPYC & Ryzen across 5 countries.", icon: Cloud },
  { href: "/vds-hosting", label: "VDS Hosting", desc: "Dedicated CPU cores in Noida & Delhi.", icon: Cpu },
  { href: "/rdp-hosting", label: "Windows VPS (RDP)", desc: "Windows Remote Desktop with administrator access.", icon: Monitor },
  { href: "/games", label: "Games & Software", desc: "Everything you can host.", icon: Gamepad2 },
  { href: "/locations", label: "Locations", desc: "Where our servers are.", icon: Globe },
  { href: "/support", label: "Support", desc: "Help center, tickets and Discord.", icon: Shield },
];

const POLICY_ITEMS = [
  { href: "/terms", label: "Terms of Service", desc: "Service agreement & billing rules" },
  { href: "/privacy", label: "Privacy Policy", desc: "How we handle & secure your data" },
  { href: "/refund-policy", label: "Refund Policy", desc: "Eligibility & refund conditions" },
  { href: "/sla", label: "Uptime SLA", desc: "Uptime guarantee & credits" },
  { href: "/aup", label: "Acceptable Use", desc: "Permitted workloads & rules" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { currency, setCurrency, currencies, symbols } = useCurrency();
  const [open, setOpen] = useState(false);
  const [mobServices, setMobServices] = useState(true);
  const [mobPolicies, setMobPolicies] = useState(false);
  const [activeDd, setActiveDd] = useState<"services" | "policies" | null>(null);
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
    const d = document.documentElement;
    const apply = () => {
      flushSync(() => setDark(next));
      d.classList.toggle("dark", next);
      d.style.backgroundColor = next ? "#070b16" : "#ffffff";
      d.style.colorScheme = next ? "dark" : "light";
    };
    try { localStorage.setItem("treemc_theme", next ? "dark" : "light"); } catch {}
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } };
    if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply();
      return;
    }
    // Page-flip: the old theme turns away like a book page, revealing the new one underneath.
    d.dataset.flip = "1";
    doc.startViewTransition(apply).finished.finally(() => { delete d.dataset.flip; });
  };

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href));
  const navLinkCls = (href: string) =>
    `relative flex h-16 items-center px-3 text-[13px] font-semibold uppercase tracking-wide transition whitespace-nowrap ${
      isActive(href) ? "text-[var(--ink)] after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-[var(--lime)]" : "text-[var(--muted)] hover:text-[var(--ink)]"
    }`;
  const ddBtnCls = "flex h-16 items-center gap-1 px-3 text-[13px] font-semibold uppercase tracking-wide text-[var(--muted)] transition hover:text-[var(--ink)]";

  return (
    <div className={`sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur ${scrolled ? "shadow-lg shadow-black/20" : ""}`}>
      <header className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <img width="32" height="32" src="/treemc-icon.png" alt="TreeMC" className="h-8 w-8 object-contain" />
          <span className="display text-lg font-extrabold uppercase leading-none tracking-tight">
            Tree<span className="text-[var(--accent)]">MC</span>
          </span>
        </Link>

        <nav className="hidden xl:flex items-center" aria-label="Main">
          <div className="relative" onMouseEnter={() => setActiveDd("services")} onMouseLeave={() => setActiveDd(null)}>
            <button type="button" aria-expanded={activeDd === "services"} onClick={() => setActiveDd((v) => (v === "services" ? null : "services"))} className={ddBtnCls}>
              Services <ChevronDown className={`h-3.5 w-3.5 transition-transform ${activeDd === "services" ? "rotate-180" : ""}`} />
            </button>
            {activeDd === "services" && (
              <div className="absolute left-0 top-full w-[560px] animate-[fadeDown_0.14s_ease-out]">
                <div className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-[var(--border)] bg-[var(--border)] shadow-2xl">
                  {SERVICE_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link key={item.href} href={item.href} onClick={() => setActiveDd(null)} className="group flex items-start gap-3 bg-[var(--surface)] p-4 transition hover:bg-[var(--card)]">
                        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--muted)] transition group-hover:text-[var(--accent)]" />
                        <span>
                          <span className="block text-sm font-semibold text-[var(--ink)]">{item.label}</span>
                          <span className="mt-0.5 block text-xs leading-snug text-[var(--muted)]">{item.desc}</span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
          <Link href="/minecraft-hosting" className={navLinkCls("/minecraft-hosting")}>Minecraft</Link>
          <Link href="/vps" className={navLinkCls("/vps")}>VPS</Link>
          <Link href="/pricing" className={navLinkCls("/pricing")}>Pricing</Link>
          <Link href="/guides" className={navLinkCls("/guides")}>Guides</Link>
          <Link href="/blog" className={navLinkCls("/blog")}>Blog</Link>
          <div className="relative" onMouseEnter={() => setActiveDd("policies")} onMouseLeave={() => setActiveDd(null)}>
            <button type="button" aria-expanded={activeDd === "policies"} onClick={() => setActiveDd((v) => (v === "policies" ? null : "policies"))} className={ddBtnCls}>
              Policies <ChevronDown className={`h-3.5 w-3.5 transition-transform ${activeDd === "policies" ? "rotate-180" : ""}`} />
            </button>
            {activeDd === "policies" && (
              <div className="absolute right-0 top-full w-72 animate-[fadeDown_0.14s_ease-out]">
                <div className="overflow-hidden rounded-md border border-[var(--border)] bg-[var(--surface)] shadow-2xl">
                  {POLICY_ITEMS.map((item) => (
                    <Link key={item.href} href={item.href} onClick={() => setActiveDd(null)} className="block border-b border-[var(--border)] px-4 py-3 last:border-0 transition hover:bg-[var(--card)]">
                      <span className="block text-sm font-semibold text-[var(--ink)]">{item.label}</span>
                      <span className="block text-xs text-[var(--muted)]">{item.desc}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <select
            id="treemc-currency"
            aria-label="Select currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
            className="h-9 cursor-pointer rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 text-xs font-semibold outline-none"
          >
            {currencies.map((c) => (
              <option key={c} value={c}>{symbols[c].trim()} {c}</option>
            ))}
          </select>
          <button type="button" aria-label="Toggle theme" onClick={toggleTheme} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] transition hover:border-[var(--muted)]">
            <Sun className="hidden h-4 w-4 dark:block" />
            <Moon className="block h-4 w-4 dark:hidden" />
          </button>
          <a href="https://billing.treemchost.pro" target="_blank" rel="noopener noreferrer" className="hidden h-9 items-center px-3 text-[13px] font-semibold uppercase tracking-wide text-[var(--muted)] hover:text-[var(--ink)] sm:inline-flex">
            Log in
          </a>
          <a href="https://discord.gg/wbH8ZVAsYg" target="_blank" rel="noopener noreferrer" className="btn-lime hidden h-9 items-center rounded-md px-4 text-[13px] font-bold uppercase tracking-wide sm:inline-flex">
            Join Discord
          </a>
          <button type="button" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border)] xl:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {open && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-[var(--border)] bg-[var(--bg)] xl:hidden">
          <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
            <button type="button" onClick={() => setMobServices((v) => !v)} className="flex w-full items-center justify-between py-3 text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
              <span>Services</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${mobServices ? "rotate-180" : ""}`} />
            </button>
            {mobServices && (
              <div className="grid grid-cols-1 border-t border-[var(--border)] sm:grid-cols-2">
                {SERVICE_ITEMS.map((l) => {
                  const Icon = l.icon;
                  return (
                    <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="flex items-center gap-3 border-b border-[var(--border)] py-3 text-sm font-semibold">
                      <Icon className="h-4 w-4 text-[var(--muted)]" /> {l.label}
                    </Link>
                  );
                })}
              </div>
            )}
            {[["/pricing", "Pricing"], ["/guides", "Guides"], ["/blog", "Blog"]].map(([href, label]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="block border-b border-[var(--border)] py-3 text-sm font-bold uppercase tracking-wide">{label}</Link>
            ))}
            <button type="button" onClick={() => setMobPolicies((v) => !v)} className="flex w-full items-center justify-between py-3 text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
              <span>Policies</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${mobPolicies ? "rotate-180" : ""}`} />
            </button>
            {mobPolicies && (
              <div className="border-t border-[var(--border)]">
                {POLICY_ITEMS.map((p) => (
                  <Link key={p.href} href={p.href} onClick={() => setOpen(false)} className="block border-b border-[var(--border)] py-3 text-sm font-semibold">{p.label}</Link>
                ))}
              </div>
            )}
            <div className="flex gap-2 py-4">
              <a href="https://billing.treemchost.pro" target="_blank" rel="noopener noreferrer" className="flex-1 rounded-md border border-[var(--border)] py-3 text-center text-sm font-bold uppercase tracking-wide">Log in</a>
              <a href="https://discord.gg/wbH8ZVAsYg" target="_blank" rel="noopener noreferrer" className="btn-lime flex-1 rounded-md py-3 text-center text-sm font-bold uppercase tracking-wide">Join Discord</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
