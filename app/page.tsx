"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Bot, Check, Cloud, Cpu, Gamepad2, Globe, Monitor } from "lucide-react";
import { useCurrency } from "../src/context/CurrencyContext";
import catalog from "../src/data/catalog.json";
import { ComparisonMatrix, CtaBanner, FaqSection, InfrastructureGrid, OsAndPanelShowcase } from "../src/components/ServiceDetails";
import { ServicePreview } from "../src/components/ServicePreview";
import Reveal from "../src/components/Reveal";
import LocationsMapSection from "../src/components/LocationsMapSection";
import MacPanelShowcase from "../src/components/MacPanelShowcase";
import { LandingHighlights } from "../src/components/LandingHighlights";
import CreatorsSection from "../src/components/CreatorsSection";
import PanelFeatures from "../src/components/PanelFeatures";
import { HelpAndCommunity, LatestPosts, PaymentStrip, WhyTreeMC } from "../src/components/HomeExtras";
import SoftwareLibrary from "../src/components/SoftwareLibrary";
import PopularPlans from "../src/components/PopularPlans";
import MinecraftPlanFinder from "../src/components/MinecraftPlanFinder";

const HOME_FAQ = [
  { q: "Where are TreeMC servers located?", a: "We operate Cloud VPS in India, Germany, Singapore, USA, and Canada; Minecraft & Game servers in India (Noida / Delhi) and Dubai (UAE); and Windows RDP / VDS in India." },
  { q: "Are DDoS protection and NVMe SSDs included?", a: "Yes. Every plan includes always-on L3/L4/L7 DDoS mitigation and enterprise Gen4 NVMe SSD storage at no extra cost." },
  { q: "Can I upgrade my plan or switch currencies?", a: "Yes. Use the currency selector in the header for live INR, USD, EUR, GBP, PKR, AED, SGD, CAD, and AUD pricing, and upgrade your resources anytime via Discord." },
  { q: "How fast is provisioning?", a: "Minecraft, Bot Hosting, and Web Hosting deploy automatically via Pterodactyl Panel. Cloud VPS, VDS, and Windows RDP are provisioned rapidly with full root or admin access." },
];

const REGIONS = [
  { name: "India", sub: "Noida / Delhi / Mumbai", flag: "/flags/india.png", services: "VPS · VDS · RDP · Games" },
  { name: "Germany", sub: "Frankfurt", flag: "/flags/germany.png", services: "Xeon Gold · Ryzen 9 · EPYC" },
  { name: "Singapore", sub: "Southeast Asia", flag: "/flags/singapore.png", services: "AMD EPYC Milan VPS" },
  { name: "USA", sub: "North America", flag: "/flags/usa.png", services: "AMD EPYC Milan VPS" },
  { name: "Canada", sub: "North America", flag: "/flags/canada.png", services: "AMD EPYC Premium VPS" },
  { name: "Dubai", sub: "UAE", flag: "/flags/dubai.png", services: "Minecraft & Game Servers" },
];

export default function HomePage() {
  const { formatPrice } = useCurrency();

  const SERVICES: { title: string; desc: string; price: number; href: string; icon: any; tag: string; kind: "minecraft" | "rust" | "fps" | "vps" | "rdp" | "bot" | "web" | "vds" }[] = [
    { title: "Minecraft Hosting", desc: "Java & Bedrock servers in India & Dubai from Sprout (2 GB) to Titan.", price: 89, href: "/minecraft-hosting", icon: Gamepad2, tag: "Minecraft", kind: "minecraft" },
    { title: "Rust Hosting", desc: "Dedicated high-clock Rust game servers on AE-Star with DDoS protection.", price: 399, href: "/game-hosting#rust", icon: Gamepad2, tag: "Rust", kind: "rust" },
    { title: "FPS & Source Games", desc: "CS:GO, Garry's Mod, Team Fortress 2, ARK & Insurgency with egg selector.", price: 249, href: "/game-hosting#fps", icon: Gamepad2, tag: "Source Games", kind: "fps" },
    { title: "Cloud VPS", desc: "Root KVM VPS across India, Germany, Singapore, USA, and Canada.", price: 359, href: "/vps", icon: Cloud, tag: "Cloud VPS", kind: "vps" },
    { title: "Windows RDP", desc: "Enterprise Windows Server remote desktop in India with NVMe SSD.", price: 685, href: "/rdp-hosting", icon: Monitor, tag: "Windows RDP", kind: "rdp" },
    { title: "Bot Hosting", desc: "Always-on 24/7 runtimes for Node.js, Python, Java & Lavalink.", price: 49, href: "/bot-hosting", icon: Bot, tag: "Bot Hosting", kind: "bot" },
    { title: "Web Hosting", desc: "Fast NVMe hosting for PHP-FPM, Nginx & Next.js apps on Pterodactyl Panel.", price: 59, href: "/webhosting", icon: Globe, tag: "Web Hosting", kind: "web" },
    { title: "India VDS", desc: "Dedicated Intel® Xeon® & AMD EPYC™ CPU cores with ECC memory in India.", price: 1699, href: "/vds-hosting", icon: Cpu, tag: "India VDS", kind: "vds" },
  ];

  return (
    <div>
      {/* Bright Sky-Inspired Clean Hero */}
      <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28" style={{background: "var(--bg)"}}>
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-white/90 px-4 py-1.5 text-xs font-semibold text-slate-900 shadow-sm dark:border-white/15 dark:bg-white/10 dark:text-white">
            Minecraft plans from {formatPrice(89)}/month
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl leading-[1.08]">
            Global server hosting{" "}
            <span className="serif-it font-normal">worldwide</span>
            <br />
            for games and apps
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base text-slate-600 dark:text-slate-300 sm:text-lg">
            Start a Minecraft Java &amp; Bedrock world from {formatPrice(89)}/month, run a Cloud VPS across 5 countries from{" "}
            {formatPrice(359)}/month, or deploy Windows RDP from {formatPrice(685)}/month.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={catalog.discordUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lime inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold shadow-sm transition"
            >
              Join our Discord <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-900/10 bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
            >
              View plans <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-slate-700 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 dark:bg-white/10 px-3.5 py-1.5 shadow-sm">
              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> 6 global regions
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 dark:bg-white/10 px-3.5 py-1.5 shadow-sm">
              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> 99.99% uptime target
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 dark:bg-white/10 px-3.5 py-1.5 shadow-sm">
              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> DDoS protection included
            </span>
          </div>

          {/* 99.99% Uptime & Metrics Strip */}
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { val: "99.99%", lbl: "Uptime Target" },
              { val: "6 Regions", lbl: "Global Locations" },
              { val: "Gen4 NVMe", lbl: "RAID-10 Storage" },
              { val: "1 Gbps", lbl: "Redundant Uplinks" },
            ].map((m) => (
              <div key={m.lbl} className="card-clean rounded-2xl px-4 py-3 text-center">
                <div className="text-lg font-extrabold text-slate-900 dark:text-white sm:text-xl">{m.val}</div>
                <div className="text-[11px] font-medium text-[var(--muted)]">{m.lbl}</div>
              </div>
            ))}
          </div>
        </div>

        <MacPanelShowcase />
      </section>

      {/* High-Contrast Offer Banner */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 -mt-6 mb-10 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 rounded-2xl border border-[#c2df42] border-l-[6px] border-l-[#6a8a12] bg-[#d9f75b] p-6 sm:px-8 sm:py-7 text-[#142009] shadow-lg">
          <div>
            <span className="inline-block rounded-md bg-[#20300f] px-2.5 py-1 text-[11px] font-bold tracking-wider text-[#e3ff85] uppercase mb-2">
              Today&apos;s Special · India &amp; Dubai
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#142009]">
              Minecraft from {formatPrice(89)}/mo · Rust &amp; FPS Games from {formatPrice(249)}/mo
            </h2>
            <p className="mt-1 text-sm text-[#3c4c20]">
              Plus India RDP 2XL (16 vCores · 64 GB ECC · 400 GB NVMe) and NVMe Web Hosting.
            </p>
          </div>
          <Link
            href="/pricing"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#17240c] px-5 py-3 text-sm font-bold text-[#efffc5] transition hover:bg-[#304616] hover:text-white"
          >
            Explore all plans <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>


      {/* Entry Plans / Services Grid */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-10 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Plans &amp; Services</span>
          <h2 className="mt-1 text-3xl font-extrabold sm:text-4xl">
            Simple <span className="serif-it font-normal text-4xl sm:text-5xl">honest</span> pricing
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.href}>
                <div className="card-clean flex h-full flex-col justify-between overflow-hidden rounded-3xl p-5 transition hover:-translate-y-0.5">
                  <div>
                    <div className="mb-4">
                      <ServicePreview kind={s.kind} />
                    </div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold">{s.title}</h3>
                      <span className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--muted)]">
                        {s.tag}
                      </span>
                    </div>
                    <div className="mt-4 flex items-baseline gap-1">
                      <span className="text-3xl font-extrabold tracking-tight">{formatPrice(s.price)}</span>
                      <span className="text-xs text-[var(--muted)]">/month</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{s.desc}</p>
                  </div>

                  <Link
                    href={s.href}
                    className="btn-lime mt-6 inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition"
                  >
                    <Icon className="h-3.5 w-3.5" /> View {s.title}
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <PopularPlans />

      <SoftwareLibrary />

      <CreatorsSection />

      <WhyTreeMC />

      <PanelFeatures />

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6"><MinecraftPlanFinder /></div>

      <LocationsMapSection />

      <InfrastructureGrid />
      <OsAndPanelShowcase />
      <ComparisonMatrix />
      <LandingHighlights />
      <HelpAndCommunity />
      <LatestPosts />
      <PaymentStrip />
        <FaqSection items={HOME_FAQ} />
      <CtaBanner />
    </div>
  );
}
