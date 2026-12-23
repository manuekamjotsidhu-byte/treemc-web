"use client";

import React from "react";
import Link from "next/link";
import { preload } from "react-dom";
import { ArrowUpRight, Bot, Check, Cloud, Cpu, Gamepad2, Globe, MessageSquare, Monitor } from "lucide-react";
import { useCurrency } from "../context/CurrencyContext";
import catalog from "../data/catalog.json";
import { inRegion, orderUrl } from "../lib/order";
import { FaqSection } from "./ServiceDetails";
import LocationsMapSection from "./LocationsMapSection";
import { LandingHighlights } from "./LandingHighlights";
import CreatorsSection from "./CreatorsSection";
import PanelFeatures from "./PanelFeatures";
import { HelpAndCommunity, LatestPosts } from "./HomeExtras";
import MinecraftPlanFinder from "./MinecraftPlanFinder";
import EntryPlans from "./EntryPlans";
import BuyWithConfidence from "./BuyWithConfidence";
import TrustpilotCard from "./TrustpilotCard";
import WorkloadMarquee from "./WorkloadMarquee";
import Node3DShowcase from "./Node3DShowcase";
import RyzenFlagship from "./RyzenFlagship";
import ChristmasEffects from "./ChristmasEffects";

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

const HERO_SLIDES = [
  { name: "bridge", label: "Minecraft" },
  { name: "racks", label: "Servers" },
  { name: "taiga", label: "Minecraft biome" },
].map((s) => ({
  ...s,
  src: `/images/hero-${s.name}-1920.webp`,
  srcSet: `/images/hero-${s.name}-1920.webp 1920w`,
  ratio: [1920, 1080],
}));
// Scenes crossfade slowly over a dark base. Only the first is preloaded; the rest start loading once it has shown,
// and a scene joins the rotation only after it has loaded, so the top of the page never flashes or jumps.
function HeroBackdrop() {
  preload(HERO_SLIDES[0].src, { as: "image", fetchPriority: "high", imageSrcSet: HERO_SLIDES[0].srcSet, imageSizes: "100vw" });
  const first = React.useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = React.useState<number[]>([]);
  const [active, setActive] = React.useState(0);
  const [still, setStill] = React.useState(false);
  const markLoaded = (i: number) => setLoaded((l) => (l.includes(i) ? l : [...l, i]));

  React.useEffect(() => {
    if (first.current?.complete && first.current.naturalWidth > 0) markLoaded(0);
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  React.useEffect(() => {
    if (still || loaded.length < 2) return;
    const t = setInterval(() => {
      setActive((a) => {
        for (let i = 1; i <= HERO_SLIDES.length; i++) {
          const k = (a + i) % HERO_SLIDES.length;
          if (loaded.includes(k)) return k;
        }
        return a;
      });
    }, 6500);
    return () => clearInterval(t);
  }, [loaded, still, active]); // a click on a dot restarts the timer

  const firstShown = loaded.includes(0);
  return (
    <>
      {HERO_SLIDES.map((s, i) =>
        i === 0 || firstShown ? (
          <img
            key={s.src}
            ref={i === 0 ? first : undefined}
            src={s.src}
            srcSet={s.srcSet}
            sizes="100vw"
            width={s.ratio[0]}
            height={s.ratio[1]}
            alt=""
            aria-hidden="true"
            fetchPriority={i === 0 ? "high" : "low"}
            decoding="async"
            onLoad={() => markLoaded(i)}
            style={{ transition: "opacity 1.6s ease, transform 9s linear" }}
            className={`absolute inset-0 -z-10 h-full w-full object-cover ${active === i && loaded.includes(i) ? "scale-105 opacity-95" : "scale-100 opacity-0"}`}
          />
        ) : null,
      )}
      {loaded.length > 1 && (
        <div className="absolute bottom-14 right-4 z-10 flex items-center gap-1 sm:bottom-14 sm:right-8" role="group" aria-label="Background scene">
          {HERO_SLIDES.map((s, i) =>
            loaded.includes(i) ? (
              <button
                key={s.src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show ${s.label} background`}
                aria-current={active === i}
                className="inline-flex min-h-[44px] min-w-[28px] items-center justify-center px-1"
              >
                <span className={`block h-2 rounded-full transition-all ${active === i ? "w-6 bg-[var(--lime)] shadow-sm" : "w-2 bg-slate-900/40 hover:bg-slate-900/70 dark:bg-white/45 dark:hover:bg-white/80"}`} />
              </button>
            ) : null,
          )}
        </div>
      )}
    </>
  );
}

export default function HomePage() {
  const { formatPrice } = useCurrency();
  const grove = inRegion(catalog.mcBudget.find((p) => p.id === "mc-grove") ?? catalog.mcBudget[0], "India");
  const sprout = inRegion(catalog.mcBudget[0], "India");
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
    { title: "FPS & Source Games", icon: Gamepad2, href: "/game-hosting/cs2", price: fps.price, text: "CS2, CS:GO, Garry's Mod, TF2, ARK and Insurgency.", specs: [["RAM", gb(fps.ram)], ["CPU", "150%"], ["NVMe", gb(fps.storage)]] },
    { title: "Bot Hosting", icon: Bot, href: "/bot-hosting", price: bot.price, text: "Always-on Node.js, Python and Go bots.", specs: [["RAM", gb(bot.ram)], ["CPU", "50%"], ["NVMe", gb(bot.storage)]] },
    { title: "Web Hosting", icon: Globe, href: "/webhosting", price: web.price, text: "Websites and apps on the Pterodactyl panel.", specs: [["RAM", gb(web.ram)], ["CPU", "100%"], ["NVMe", gb(web.storage)]] },
    { title: "Cloud VPS", icon: Cloud, href: "/vps", price: vps.expectedSellingPrice, text: "Root KVM servers in five countries.", specs: [["RAM", vps.ram], ["vCores", String(vps.vCores)], ["NVMe", vps.storage]] },
    { title: "India VDS", icon: Cpu, href: "/vds-hosting", price: vds.price, text: "Dedicated CPU cores with ECC memory.", specs: [["RAM", vds.ram], ["vCores", "6"], ["NVMe", vds.storage]] },
    { title: "Windows RDP", icon: Monitor, href: "/rdp-hosting", price: rdp.price, text: "Windows remote desktop with admin access, in India.", specs: [["RAM", gb(rdp.ram)], ["vCores", String(rdp.vCores)], ["NVMe", gb(rdp.storage)]] },
  ];

  const quick = [
    { label: "Minecraft", href: "/minecraft-hosting", price: sprout.price, icon: Gamepad2 },
    { label: "Rust & game servers", href: "/game-hosting", price: fps.price, icon: Gamepad2 },
    { label: "Discord & code bots", href: "/bot-hosting", price: bot.price, icon: Bot },
    { label: "Websites", href: "/webhosting", price: web.price, icon: Globe },
    { label: "Cloud VPS", href: "/vps", price: vps.expectedSellingPrice, icon: Cloud },
    { label: "Windows RDP", href: "/rdp-hosting", price: rdp.price, icon: Monitor },
  ];

  const facts = [
    { big: "6", small: "server regions", note: "India, Dubai, Germany, Singapore, USA, Canada" },
    { big: "99.99%", small: "uptime target", note: "Coverage and exclusions are in the SLA" },
    { big: formatPrice(sprout.price), small: "Minecraft from, per month", note: `Bots from ${formatPrice(bot.price)}/month` },
    { big: "Discord", small: "support from our team", note: "Ask which plan fits before you buy" },
  ];

  return (
    <div>
      {/* Hero: left-aligned, crisp scene visibility in both light & dark themes */}
      <section className="relative isolate -mt-20 overflow-hidden bg-slate-100 pt-32 text-slate-900 sm:pt-36 dark:bg-[#050a14] dark:text-white">
        <HeroBackdrop />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-white/92 via-white/62 to-white/10 lg:via-white/48 lg:to-transparent dark:from-slate-950/90 dark:via-slate-950/55 dark:to-slate-950/10" />
        <ChristmasEffects contained />
        <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:pb-24">
          <div className="lg:pt-6">
            <p className="hero-stagger text-xs font-bold uppercase tracking-[0.18em] text-lime-700 dark:text-[var(--lime)]" style={{ "--d": "0ms" } as React.CSSProperties}>TreeMC Host</p>
            <h1 className="hero-stagger mt-5 text-[clamp(2.1rem,7vw,3.75rem)] font-semibold leading-[1.05] tracking-tight" style={{ "--d": "70ms" } as React.CSSProperties}>
              Pick your server.<br /><span className="text-lime-700 dark:text-[var(--lime)]">We run it.</span>
            </h1>
            <p className="hero-stagger mt-5 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg dark:text-white/80" style={{ "--d": "140ms" } as React.CSSProperties}>
              Minecraft Java &amp; Bedrock from {formatPrice(sprout.price)}/month, Cloud VPS in five countries from {formatPrice(vps.expectedSellingPrice)}/month, and Windows RDP from {formatPrice(rdp.price)}/month. Pick a plan, pay monthly, ask us on Discord if you are unsure.
            </p>
            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3" style={{ "--d": "210ms" } as React.CSSProperties}>
              <Link href="/pricing" className="btn-lime inline-flex min-h-[44px] items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold shadow-lg">
                View plans
              </Link>
              <a href={catalog.discordUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-900/20 bg-white/60 px-6 py-3 text-sm font-bold text-slate-900 transition hover:bg-white dark:border-white/30 dark:bg-transparent dark:text-white dark:hover:bg-white/10">
                <MessageSquare className="h-4 w-4" /> Talk to us on Discord
              </a>
            </div>
            <ul className="hero-stagger mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-700 dark:text-white/75" style={{ "--d": "280ms" } as React.CSSProperties}>
              {["6 server regions", "99.99% uptime target", "DDoS protection included"].map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-lime-700 dark:text-[var(--lime)]" /> {t}</li>
              ))}
            </ul>
          </div>

          <div className="hero-stagger rounded-2xl border border-slate-900/10 bg-white/90 p-5 shadow-xl dark:border-white/15 dark:bg-white/[0.07] dark:shadow-none backdrop-blur-md sm:p-6" style={{ "--d": "180ms" } as React.CSSProperties}>
            <p className="text-sm font-semibold">What do you want to run?</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-white/60">Choose one and see its plans.</p>
            <ul className="mt-4 divide-y divide-slate-900/10 dark:divide-white/10">
              {quick.map((q) => {
                const Icon = q.icon;
                return (
                  <li key={q.label}>
                    <Link href={q.href} className="group flex items-center gap-3 py-3 transition hover:pl-1">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900/5 dark:bg-white/10"><Icon className="h-4 w-4 text-lime-700 dark:text-[var(--lime)]" /></span>
                      <span className="flex-1 text-sm font-semibold">{q.label}</span>
                      <span className="text-xs text-slate-500 dark:text-white/60">from {formatPrice(q.price)}/mo</span>
                      <ArrowUpRight className="h-4 w-4 text-slate-400 dark:text-white/40 transition group-hover:text-lime-700 dark:group-hover:text-[var(--lime)]" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Offer bar */}
        <Link href="/minecraft-hosting" className="block border-t border-slate-900/10 bg-white/80 dark:border-white/10 dark:bg-black/40 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-3 text-center text-sm sm:px-6">
            <span className="rounded bg-[var(--lime)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#18240a]">Code WELCOME10</span>
            <span className="font-medium">10% off your first order on Minecraft and game server plans</span>
            <span className="inline-flex items-center gap-1 font-bold text-lime-700 dark:text-[var(--lime)]">See plans</span>
          </div>
        </Link>
      </section>

      {/* Facts strip */}
      <section className="rv mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="grid divide-y divide-[var(--border)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {facts.map((f) => (
            <div key={f.small} className="p-6">
              {f.big === "6" ? (
                <p className="text-3xl font-semibold tracking-tight tabular-nums" data-count="6" data-decimals="0">6</p>
              ) : f.big === "99.99%" ? (
                <p className="text-3xl font-semibold tracking-tight tabular-nums" data-count="99.99" data-decimals="2" data-suffix="%">99.99%</p>
              ) : (
                <p className="text-3xl font-semibold tracking-tight">{f.big}</p>
              )}
              <p className="mt-1 text-sm font-medium">{f.small}</p>
              <p className="mt-2 text-xs text-[var(--muted)]">{f.note}</p>
            </div>
          ))}
        </div>
        <ul className="mt-5 flex flex-wrap justify-center gap-2">
          {REGIONS.map((r) => (
            <li key={r.name} className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3.5 py-1.5 text-xs font-semibold">
              <img src={r.flag} alt="" width={24} height={16} loading="lazy" className="h-3.5 w-5 rounded-sm object-cover" /> {r.name}
            </li>
          ))}
        </ul>
      </section>

      <WorkloadMarquee />

      <RyzenFlagship />

      <Node3DShowcase />

      {/* Services as rows */}
      <section className="rv mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--muted)]">Services</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Everything we host</h2>
        </div>
        <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]">
          <Link href="/minecraft-hosting" className="relative flex flex-col gap-4 overflow-hidden bg-slate-100 p-6 text-slate-900 sm:flex-row dark:bg-slate-900 dark:text-white sm:items-center sm:justify-between">
            <img src="/images/minecraft-banner.webp" alt="" width={1280} height={715} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-85 dark:opacity-45" />
            <span className="absolute inset-0 bg-gradient-to-r from-white/92 via-white/70 to-white/15 dark:from-slate-950/90 dark:via-slate-950/60 dark:to-slate-950/25" />
            <span className="relative">
              <span className="text-xl font-semibold">Minecraft Hosting</span>
              <span className="mt-1 block text-sm text-slate-700 dark:text-white/80">Java &amp; Bedrock servers in India and Dubai. Example: {grove.name} · {grove.ram} RAM · {grove.cpu.replace(" vCPU", "")} CPU · {grove.nvme}.</span>
            </span>
            <span className="relative flex items-center gap-3 text-sm">
              <span>From <b>{formatPrice(sprout.price)}/mo</b></span>
              <span className="btn-lime flex h-9 w-9 items-center justify-center rounded-xl"><ArrowUpRight className="h-4 w-4" /></span>
            </span>
          </Link>
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <Link key={s.href} href={s.href} className="group grid items-center gap-3 border-t border-[var(--border)] p-5 transition hover:bg-slate-900/[0.03] dark:hover:bg-white/[0.04] md:grid-cols-[1.1fr_1.4fr_1.2fr_10rem]">
                <span className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900/[0.05] dark:bg-white/10"><Icon className="h-4 w-4" /></span>
                  <span className="text-base font-semibold">{s.title}</span>
                </span>
                <span className="text-sm text-[var(--muted)]">{s.text}</span>
                <span className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
                  {(s.specs as [string, string][]).map(([k, v]) => (
                    <span key={k}><span className="text-[var(--muted)]">{k} </span><b>{v}</b></span>
                  ))}
                </span>
                <span className="flex items-center justify-between gap-3 text-sm md:justify-end">
                  <span className="text-[var(--muted)]">from <b className="text-[var(--ink)]">{formatPrice(s.price)}/mo</b></span>
                  <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            );
          })}
          <a href={catalog.discordUrl} target="_blank" rel="noopener noreferrer" className="flex flex-col gap-2 border-t border-dashed border-[var(--border)] p-5 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-sm"><b>Need something custom?</b> <span className="text-[var(--muted)]">Tell us the resources and software you want to run.</span></span>
            <span className="inline-flex items-center gap-2 text-sm font-bold"><MessageSquare className="h-4 w-4" /> Ask on Discord <ArrowUpRight className="h-4 w-4" /></span>
          </a>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6"><MinecraftPlanFinder className="" /></div>

      {/* Entry plans as a table */}
      <section className="rv mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--muted)]">Starting plans</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Start small, upgrade when you need to</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">The smallest plan of each service. Pick a location and CPU; every tier is on the <Link href="/pricing" className="font-semibold underline">pricing page</Link>.</p>
        </div>
        <EntryPlans />
      </section>

      <div className="cv-auto">
        <PanelFeatures />
        <LocationsMapSection />
        <LandingHighlights />
        <BuyWithConfidence />
        <CreatorsSection />
        <TrustpilotCard />
        <HelpAndCommunity />
        <LatestPosts />
        <FaqSection items={HOME_FAQ} />

        {/* Closing banner */}
        <section className="rv mx-auto max-w-6xl px-4 pb-16 sm:px-6">
          <div className="relative isolate overflow-hidden rounded-2xl border border-[var(--border)] px-6 py-16 text-center text-slate-900 dark:border-transparent dark:text-white">
            <img src="/images/minecraft-banner.webp" alt="" width={1280} height={715} loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-90 dark:opacity-80" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white/80 via-white/65 to-white/82 dark:from-slate-950/55 dark:via-slate-950/50 dark:to-slate-950/65" />
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Ready to start your <span className="serif-it font-normal">server?</span></h2>
            <p className="mt-2 text-sm text-slate-700 dark:text-white/85">Order in billing, or ask our team on Discord which plan fits.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href={catalog.billingUrl} target="_blank" rel="noopener noreferrer" className="btn-lime inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold">Order in billing <ArrowUpRight className="h-4 w-4" /></a>
              <a href={catalog.discordUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white dark:bg-white dark:text-slate-900">Join our Discord</a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
