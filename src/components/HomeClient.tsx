"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Bot, Check, Cloud, Cpu, Gamepad2, Gift, Globe, MessageSquare, Monitor, ShieldCheck, Terminal } from "lucide-react";
import { useCurrency } from "../context/CurrencyContext";
import catalog from "../data/catalog.json";
import { orderUrl } from "../lib/order";
import { FaqSection } from "./ServiceDetails";
import Reveal from "./Reveal";
import LocationsMapSection from "./LocationsMapSection";
import { LandingHighlights } from "./LandingHighlights";
import CreatorsSection from "./CreatorsSection";
import PanelFeatures from "./PanelFeatures";
import { HelpAndCommunity, LatestPosts } from "./HomeExtras";
import MinecraftPlanFinder from "./MinecraftPlanFinder";
import TrustpilotCard from "./TrustpilotCard";

const HOME_FAQ = [
  { q: "Where are TreeMC servers located?", a: "We operate Cloud VPS in India, Germany, Singapore, USA, and Canada; Minecraft & Game servers in India (Noida / Delhi) and Dubai (UAE); and Windows RDP / VDS in India." },
  { q: "Are DDoS protection and NVMe SSDs included?", a: "Yes. Every plan includes always-on L3/L4/L7 DDoS mitigation and enterprise Gen4 NVMe SSD storage at no extra cost." },
  { q: "Can I upgrade my plan or switch currencies?", a: "Yes. Use the currency selector in the header for live INR, USD, EUR, GBP, PKR, AED, SGD, CAD, and AUD pricing, and upgrade your resources anytime via Discord." },
  { q: "How fast is provisioning?", a: "Minecraft, Bot Hosting, and Web Hosting deploy automatically via Pterodactyl Panel. Cloud VPS, VDS, and Windows RDP are provisioned rapidly with full root or admin access." },
];

const REGIONS = [
  { name: "India", flag: "/flags/india.png" },
  { name: "Dubai", flag: "/flags/dubai.png" },
  { name: "Germany", flag: "/flags/germany.png" },
  { name: "Singapore", flag: "/flags/singapore.png" },
  { name: "USA", flag: "/flags/usa.webp" },
  { name: "Canada", flag: "/flags/canada.png" },
];

function Heading({ label, children, text }: { label: string; children: React.ReactNode; text: string }) {
  return (
    <div className="mb-10 grid gap-4 md:grid-cols-[1.2fr_1fr] md:items-end">
      <div>
        <p className="serif-it text-sm text-[var(--muted)]">[ {label} ]</p>
        <h2 className="mt-2 text-3xl font-medium leading-[1.08] tracking-tight sm:text-5xl">{children}</h2>
      </div>
      <p className="max-w-md text-sm leading-relaxed text-[var(--muted)] md:justify-self-end">{text}</p>
    </div>
  );
}

function Specs({ items }: { items: [string, string][] }) {
  return (
    <dl className="grid grid-cols-3 gap-2 rounded-2xl bg-slate-900/[0.04] p-3 dark:bg-white/[0.05]">
      {items.map(([k, v]) => (
        <div key={k} className="min-w-0">
          <dt className="text-[10px] text-[var(--muted)]">{k}</dt>
          <dd className="mt-0.5 text-sm font-bold">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function HomePage() {
  const { formatPrice } = useCurrency();
  const grove = catalog.mcBudget.find((p) => p.id === "mc-grove") ?? catalog.mcBudget[0];
  const sprout = catalog.mcBudget[0];
  const vps = catalog.vpsPlans[0];
  const rdp = catalog.rdpPlans[0];
  const bot = catalog.botPlans[0];
  const web = catalog.webPlans[0];
  const vds = catalog.vdsPlans[0];
  const rust = catalog.rustPlans[0];
  const fps = catalog.fpsPlans[0];
  const gb = (v: string) => v.replace(/ (ECC )?RAM| NVMe( SSD)?/g, "");

  const services = [
    { title: "Rust Hosting", icon: Gamepad2, href: "/rust-hosting", price: rust.price, text: "Rust servers with Oxide / uMod support.", specs: [["RAM", gb(rust.ram)], ["CPU", "200%"], ["NVMe", gb(rust.storage)]] },
    { title: "FPS & Source Games", icon: Gamepad2, href: "/game-hosting#fps", price: fps.price, text: "CS:GO, Garry's Mod, TF2, ARK and Insurgency.", specs: [["RAM", gb(fps.ram)], ["CPU", "150%"], ["NVMe", gb(fps.storage)]] },
    { title: "Bot Hosting", icon: Bot, href: "/bot-hosting", price: bot.price, text: "Always-on Node.js, Python and Go bots.", specs: [["RAM", gb(bot.ram)], ["CPU", "50%"], ["NVMe", gb(bot.storage)]] },
    { title: "Web Hosting", icon: Globe, href: "/webhosting", price: web.price, text: "Websites and apps on the Pterodactyl panel.", specs: [["RAM", gb(web.ram)], ["CPU", "100%"], ["NVMe", gb(web.storage)]] },
    { title: "Cloud VPS", icon: Cloud, href: "/vps", price: vps.expectedSellingPrice, text: "Root KVM servers in five countries.", specs: [["RAM", vps.ram], ["vCores", String(vps.vCores)], ["NVMe", vps.storage]] },
    { title: "India VDS", icon: Cpu, href: "/vds-hosting", price: vds.price, text: "Dedicated CPU cores with ECC memory.", specs: [["RAM", vds.ram], ["vCores", "6"], ["NVMe", vds.storage]] },
    { title: "Windows RDP", icon: Monitor, href: "/rdp-hosting", price: rdp.price, text: "Windows remote desktop with admin access, in India.", specs: [["RAM", gb(rdp.ram)], ["vCores", String(rdp.vCores)], ["NVMe", gb(rdp.storage)]] },
  ];

  const entry = [
    { name: sprout.name, tag: "Minecraft", price: sprout.price, url: orderUrl(sprout, "India"), list: [`${sprout.ram} RAM`, sprout.cpu, sprout.nvme, `${sprout.backups} automated backup`, "DDoS protection"] },
    { name: bot.name, tag: "Bot Hosting", price: bot.price, url: orderUrl(bot), list: [bot.ram, bot.cpu, bot.storage, bot.runtime, "DDoS protection"] },
    { name: web.name, tag: "Web Hosting", price: web.price, url: orderUrl(web), list: [web.ram, web.cpu, web.storage, web.databases, web.backups] },
    { name: vps.name, tag: "Cloud VPS", price: vps.expectedSellingPrice, url: orderUrl(vps), list: [`${vps.ram} ECC RAM`, `${vps.vCores} vCores`, `${vps.storage} NVMe SSD`, vps.bandwidth, "DDoS protection"] },
    { name: vds.name, tag: "India VDS", price: vds.price, url: orderUrl(vds), list: [`${vds.ram} ECC RAM`, vds.vCores, `${vds.storage} NVMe SSD`, vds.bandwidth, "DDoS protection"] },
    { name: rdp.name, tag: "Windows RDP", price: rdp.price, url: orderUrl(rdp), list: [rdp.ram, `${rdp.vCores} vCores`, rdp.storage, rdp.bandwidth, "Full admin access"] },
  ];

  const glass = "rounded-2xl bg-white/95 p-4 text-left text-slate-900 shadow-xl backdrop-blur dark:bg-slate-900/95 dark:text-white";

  return (
    <div>
      {/* Hero: full-width scene, headline, panel preview */}
      <section className="relative isolate -mt-20 overflow-hidden pt-32 sm:pt-40">
        <img src="/images/minecraft-banner.webp" width={1280} height={715} alt="" aria-hidden="true" fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-950/70 via-slate-950/35 to-slate-950/10" />
        <div className="mx-auto max-w-5xl px-4 text-center text-white sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-slate-900 shadow">
            <span className="btn-lime flex h-5 w-5 items-center justify-center rounded-full"><Gift className="h-3 w-3" /></span>
            Minecraft plans from {formatPrice(sprout.price)}/month
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight drop-shadow-lg sm:text-6xl">
            Global server hosting <span className="serif-it font-normal">worldwide</span>
            <br className="hidden sm:block" /> for games and apps
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-white/90 drop-shadow sm:text-lg">
            Start a Minecraft Java &amp; Bedrock world from {formatPrice(sprout.price)}/month, run a Cloud VPS across 5 countries from {formatPrice(vps.expectedSellingPrice)}/month, or deploy Windows RDP from {formatPrice(rdp.price)}/month.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href={catalog.discordUrl} target="_blank" rel="noopener noreferrer" className="btn-lime inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold shadow-lg">
              Join our Discord <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link href="/pricing" className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-bold text-slate-900 shadow-lg transition hover:-translate-y-0.5">
              View plans <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-7 flex flex-wrap items-center justify-center gap-2.5 text-xs font-semibold text-slate-900">
            {["6 global regions", "99.99% uptime target", "DDoS protection"].map((t) => (
              <li key={t} className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 shadow">
                <Check className="h-3.5 w-3.5 text-emerald-600" /> {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto mt-12 h-[430px] max-w-5xl px-4 sm:h-[460px]">
          {/* Plan preview, built from the real Grove plan */}
          <div className="mx-auto w-full max-w-md rounded-t-[2.5rem] border-[10px] border-b-0 border-slate-950 bg-gradient-to-b from-emerald-700 to-emerald-900 text-white shadow-2xl">
            <div className="mx-auto mt-2 h-5 w-28 rounded-full bg-slate-950" />
            <div className="p-5 pb-0">
              <p className="text-[11px] text-white/70">Panel preview</p>
              <p className="text-sm font-bold">{grove.name} · Minecraft</p>
              <p className="mt-4 text-5xl font-semibold tracking-tight">{grove.ram.replace(" GB", "")}<span className="ml-1 text-lg">GB RAM</span></p>
              <div className="mt-4 flex gap-2 text-xs font-bold">
                <span className="btn-lime rounded-xl px-5 py-2">Start</span>
                <span className="rounded-xl bg-white px-5 py-2 text-slate-900">Restart</span>
              </div>
              <div className="mt-5 rounded-t-3xl bg-white p-4 pb-8 text-slate-900">
                <p className="text-xs font-bold">In your panel</p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {["Live console", "Files & SFTP", "Backups", "Version changer", "Plugins & mods", "Schedules"].map((t) => (
                    <span key={t} className="flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-3 text-[11px] font-semibold">
                      <Terminal className="h-3.5 w-3.5 shrink-0 text-emerald-700" /> {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className={`absolute left-4 top-24 hidden w-56 lg:block ${glass}`}>
            <p className="text-xs font-bold">{grove.name} resources</p>
            {[["CPU limit", grove.cpu.replace(" vCPU", "")], ["Memory", grove.ram], ["Storage", grove.nvme]].map(([k, v]) => (
              <div key={k} className="mt-3">
                <div className="flex justify-between text-[11px]"><span className="opacity-60">{k}</span><b>{v}</b></div>
                <div className="btn-lime mt-1.5 h-1 rounded-full" />
              </div>
            ))}
          </div>
          <div className={`absolute right-4 top-36 hidden w-56 lg:block ${glass}`}>
            <p className="text-xs font-bold">Included</p>
            {[`${grove.backups} automated backups`, "DDoS protection", "Java & Bedrock", "India or Dubai"].map((t) => (
              <p key={t} className="mt-3 flex items-center gap-2 text-[11px] font-medium"><ShieldCheck className="h-3.5 w-3.5 text-emerald-600" /> {t}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Offer */}
      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        <div className="btn-lime flex flex-col items-start justify-between gap-5 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="inline-block rounded-md bg-[#18240a] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">Use code WELCOME10</p>
            <p className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">10% off your first order</p>
            <p className="mt-1 text-sm opacity-80">On Minecraft and game server plans.</p>
          </div>
          <Link href="/minecraft-hosting" className="inline-flex items-center gap-2 rounded-2xl bg-[#18240a] px-6 py-3 text-sm font-bold text-white">
            See Minecraft plans <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* About */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Heading label="About TreeMC" text="TreeMC Host runs Minecraft, game, bot and web hosting, cloud VPS, VDS and Windows RDP, with support from our team on Discord.">
          Hosting for <span className="serif-it font-normal">your community.</span>
        </Heading>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="card-clean rounded-3xl p-6">
            <h3 className="text-xl font-semibold">6 locations</h3>
            <div className="mt-5 grid grid-cols-2 gap-2">
              {REGIONS.map((r) => (
                <span key={r.name} className="flex items-center gap-2 rounded-xl bg-slate-900/[0.04] px-3 py-2.5 text-xs font-semibold dark:bg-white/[0.05]">
                  <img src={r.flag} alt="" width={24} height={16} loading="lazy" className="h-4 w-6 rounded-sm object-cover" /> {r.name}
                </span>
              ))}
            </div>
          </div>
          <div className="relative min-h-[220px] overflow-hidden rounded-3xl bg-slate-900">
            <img src="/images/vps.webp" alt="" width={1280} height={855} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 p-4 text-slate-900">
              <p className="serif-it text-4xl">99.99%</p>
              <p className="mt-1 text-xs text-slate-600">Uptime target. Coverage and exclusions are in the <Link href="/sla" className="font-semibold underline">SLA</Link>.</p>
            </div>
          </div>
          <div className="card-clean flex flex-col justify-between rounded-3xl p-6">
            <div>
              <h3 className="text-xl font-semibold">Monthly billing</h3>
              <p className="mt-5 text-xs text-[var(--muted)]">Minecraft plans from</p>
              <p className="serif-it text-6xl">{formatPrice(sprout.price)}<span className="text-2xl">/mo</span></p>
              <p className="mt-2 text-xs text-[var(--muted)]">Bots from {formatPrice(bot.price)}/month</p>
            </div>
            <a href={orderUrl(sprout, "India")} target="_blank" rel="noopener noreferrer" className="btn-lime mt-6 inline-flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold">
              Start now <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <Heading label="What we host" text="Pick a game panel with backups, a Linux server with root access, or a Windows desktop you log into remotely.">
          Pick the service <br />that <span className="serif-it font-normal">fits</span>
        </Heading>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Link href="/minecraft-hosting" className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl bg-slate-900 p-6 text-white lg:row-span-2">
            <img src="/images/minecraft-banner.webp" alt="" width={1280} height={715} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <span className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/20 to-slate-950/80" />
            <span className="relative">
              <h3 className="text-xl font-semibold">Minecraft Hosting</h3>
              <span className="mt-2 block text-sm text-white/85">Java &amp; Bedrock servers in India and Dubai.</span>
            </span>
            <span className="relative block">
              <span className="block rounded-2xl bg-white p-4 text-slate-900">
                <span className="mb-3 block text-xs font-semibold">Example: {grove.name} · {formatPrice(grove.price)}/month</span>
                <span className="grid grid-cols-3 gap-2">
                  {[["RAM", grove.ram], ["CPU", grove.cpu.replace(" vCPU", "")], ["NVMe", grove.nvme.replace(" NVMe", "")]].map(([k, v]) => (
                    <span key={k} className="rounded-xl bg-slate-100 p-2.5"><span className="block text-[10px] text-slate-500">{k}</span><b className="text-base">{v}</b></span>
                  ))}
                </span>
              </span>
              <span className="mt-4 flex items-center justify-between text-sm">
                <span>From <b>{formatPrice(sprout.price)}/mo</b></span>
                <span className="btn-lime flex h-9 w-9 items-center justify-center rounded-xl"><ArrowUpRight className="h-4 w-4" /></span>
              </span>
            </span>
          </Link>

          {services.map((s) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.href} className="h-full">
                <Link href={s.href} className="card-clean flex h-full flex-col justify-between gap-5 rounded-3xl p-5 transition hover:-translate-y-0.5">
                  <span>
                    <span className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400"><Icon className="h-4 w-4" /></span>
                      <h3 className="text-lg font-semibold">{s.title}</h3>
                    </span>
                    <span className="mt-3 block text-sm text-[var(--muted)]">{s.text}</span>
                  </span>
                  <Specs items={s.specs as [string, string][]} />
                  <span className="flex items-center justify-between text-sm">
                    <span className="text-[var(--muted)]">From <b className="text-[var(--ink)]">{formatPrice(s.price)}/mo</b></span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900/[0.05] dark:bg-white/10"><ArrowUpRight className="h-4 w-4" /></span>
                  </span>
                </Link>
              </Reveal>
            );
          })}

          <a href={catalog.discordUrl} target="_blank" rel="noopener noreferrer" className="flex flex-col justify-center gap-3 rounded-3xl border border-dashed border-slate-900/20 p-6 dark:border-white/20 sm:col-span-2 lg:col-span-3 sm:flex-row sm:items-center sm:justify-between">
            <span>
              <h3 className="text-lg font-semibold">Need something custom?</h3>
              <span className="mt-1 block text-sm text-[var(--muted)]">Tell us the resources and software you want to run.</span>
            </span>
            <span className="inline-flex items-center gap-2 text-sm font-bold"><MessageSquare className="h-4 w-4" /> Ask on Discord <ArrowUpRight className="h-4 w-4" /></span>
          </a>
        </div>
      </section>

      {/* Entry plans */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-10 text-center">
          <p className="serif-it text-sm text-[var(--muted)]">[ Starting plans ]</p>
          <h2 className="mt-2 text-3xl font-medium tracking-tight sm:text-5xl">Start small, <span className="serif-it font-normal">scale when ready</span></h2>
          <p className="mt-3 text-sm text-[var(--muted)]">The entry plan for each service. Every tier is on the pricing page.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {entry.map((p, i) => (
            <div key={p.tag} className={`card-clean relative flex flex-col rounded-3xl p-6 ${i === 0 ? "!border-2 !border-slate-900 dark:!border-[var(--lime)]" : ""}`}>
              {i === 0 && <span className="btn-lime absolute -top-3 left-5 rounded-md px-3 py-0.5 text-[11px] font-bold">Entry plan</span>}
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold">{p.name}</h3>
                <span className="shrink-0 rounded-md bg-blue-500/10 px-2 py-0.5 text-[11px] font-semibold text-blue-600 dark:text-blue-400">{p.tag}</span>
              </div>
              <p className="mt-2"><span className="text-4xl font-semibold tracking-tight">{formatPrice(p.price)}</span> <span className="text-xs text-[var(--muted)]">/month</span></p>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className={`mt-5 block rounded-xl py-3 text-center text-sm font-bold ${i === 0 ? "btn-lime" : "bg-slate-900/[0.05] transition hover:bg-slate-900/10 dark:bg-white/10"}`}>
                Order now
              </a>
              <ul className="mt-5 space-y-2.5 border-t border-[var(--border)] pt-5 text-xs">
                {p.list.map((t) => (
                  <li key={t} className="flex items-start gap-2.5"><Check className="mt-px h-3.5 w-3.5 shrink-0" /> {t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-[var(--muted)]">Compare every plan on the <Link href="/pricing" className="font-semibold underline">pricing page</Link>.</p>
      </section>

      <div className="cv-auto">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6"><MinecraftPlanFinder /></div>
        <PanelFeatures />
        <LocationsMapSection />
        <LandingHighlights />
        <CreatorsSection />
        <TrustpilotCard />
        <HelpAndCommunity />
        <LatestPosts />
        <FaqSection items={HOME_FAQ} />

        {/* Closing banner */}
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
          <div className="relative isolate overflow-hidden rounded-3xl px-6 py-16 text-center text-white">
            <img src="/images/minecraft-banner.webp" alt="" width={1280} height={715} loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover" />
            <div className="absolute inset-0 -z-10 bg-slate-950/55" />
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Ready to start your <span className="serif-it font-normal">server?</span></h2>
            <p className="mt-2 text-sm text-white/85">Order in billing, or ask our team on Discord which plan fits.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href={catalog.billingUrl} target="_blank" rel="noopener noreferrer" className="btn-lime inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold">Order in billing <ArrowUpRight className="h-4 w-4" /></a>
              <a href={catalog.discordUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-bold text-slate-900">Join our Discord</a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
