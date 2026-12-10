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

const HERO_SLIDES = [
  { name: "bridge", hd: true, label: "Minecraft" },
].map((s) => ({
  ...s,
  src: `/images/hero-${s.name}-1920.webp`,
  // only photos that really exist at 3840 wide offer that size
  srcSet: s.hd ? `/images/hero-${s.name}-1920.webp 1920w, /images/hero-${s.name}-3840.webp 3840w` : `/images/hero-${s.name}-1920.webp 1920w`,
  ratio: [3840, 2160],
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
            className={`absolute inset-0 -z-10 h-full w-full object-cover ${active === i && loaded.includes(i) ? "scale-105 opacity-80" : "scale-100 opacity-0"}`}
          />
        ) : null,
      )}
      {loaded.length > 1 && (
        <div className="absolute bottom-5 right-5 z-10 flex gap-2 sm:right-8" role="group" aria-label="Background scene">
          {HERO_SLIDES.map((s, i) =>
            loaded.includes(i) ? (
              <button
                key={s.src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show ${s.label} background`}
                aria-current={active === i}
                className={`h-2 rounded-full transition-all ${active === i ? "w-6 bg-[var(--lime)]" : "w-2 bg-[var(--muted)]/50 hover:bg-[var(--muted)]"}`}
              />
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
    { title: "FPS & Source Games", icon: Gamepad2, href: "/game-hosting#fps", price: fps.price, text: "CS:GO, Garry's Mod, TF2, ARK and Insurgency.", specs: [["RAM", gb(fps.ram)], ["CPU", "150%"], ["NVMe", gb(fps.storage)]] },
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
      {/* Hero: left-aligned, dark scene, server chooser */}
      <section className="relative isolate overflow-hidden bg-[var(--bg)] pt-16 text-[var(--ink)] sm:pt-24">
        <HeroBackdrop />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[var(--bg)] via-[var(--bg)]/80 to-[var(--bg)]/10" />
        <div className="absolute inset-0 -z-10 bg-[var(--bg)]/55 lg:hidden" />
        <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:pb-24">
          <div className="lg:pt-6">
            <p className="kicker">TreeMC Host</p>
            <h1 className="mt-5 text-[2.5rem] sm:text-6xl">
              Pick your server.<br /><span className="text-[var(--accent)]">We run it.</span>
            </h1>
            <ul className="mt-5 max-w-sm">
              {[
                { label: "Minecraft", price: sprout.price },
                { label: "Cloud VPS", price: vps.expectedSellingPrice },
                { label: "Windows RDP", price: rdp.price },
              ].map((r) => (
                <li key={r.label} className="flex items-baseline gap-3 border-b border-[var(--border)] py-1.5 text-sm first:border-t">
                  <span className="text-[var(--muted)]">{r.label}</span>
                  <span className="flex-1" />
                  <span className="font-bold text-[var(--ink)]">from {formatPrice(r.price)}<span className="text-xs font-normal text-[var(--muted)]">/mo</span></span>
                </li>
              ))}
            </ul>
            <p className="mt-3 max-w-xl text-sm text-[var(--muted)]">Pick a plan, pay monthly, ask us on Discord if you are unsure.</p>
            <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap sm:items-center">
              <Link href="/pricing" className="btn-lime inline-flex items-center justify-center gap-2 rounded-md px-6 py-3.5 text-sm font-bold uppercase tracking-wide">
                View plans <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a href={catalog.discordUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-md border border-[var(--border)] bg-[var(--bg)]/60 px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-[var(--ink)] transition hover:border-[var(--muted)]">
                <MessageSquare className="h-4 w-4" /> Talk to us on Discord
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-[var(--muted)]">
              {["6 server regions", "99.99% uptime target", "DDoS protection included"].map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-[var(--accent)]" /> {t}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-md border border-[var(--border)] bg-[var(--card)]/95 shadow-sm backdrop-blur">
            <p className="border-b border-[var(--border)] px-5 py-4 text-xs font-bold uppercase tracking-[0.16em] text-[var(--muted)]">What do you want to run?</p>
            <ul className="divide-y divide-[var(--border)]">
              {quick.map((q) => {
                const Icon = q.icon;
                return (
                  <li key={q.label}>
                    <Link href={q.href} className="group flex items-center gap-3 px-5 py-3.5 transition hover:bg-[var(--surface)]">
                      <Icon className="h-4 w-4 text-[var(--accent)]" />
                      <span className="flex-1 text-sm font-semibold">{q.label}</span>
                      <span className="text-xs text-[var(--muted)]">from <b className="text-sm text-[var(--ink)]">{formatPrice(q.price)}</b>/mo</span>
                      <ArrowUpRight className="h-4 w-4 text-[var(--muted)] transition group-hover:text-[var(--accent)]" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

      </section>

      {/* Offer bar (outside the hero so the slide dots never sit on it) */}
      <div>
        <Link href="/minecraft-hosting" className="block border-y border-[var(--border)] bg-[var(--surface)]">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-3 text-center text-sm sm:px-6">
            <span className="rounded-sm bg-[var(--lime)] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#18240a]">Code WELCOME10</span>
            <span className="font-medium">10% off your first order on Minecraft and game server plans</span>
            <span className="inline-flex items-center gap-1 font-bold text-[var(--accent)]">See plans <ArrowUpRight className="h-3.5 w-3.5" /></span>
          </div>
        </Link>
      </div>

      <div>
      {/* Facts strip */}
      <section className="mx-auto max-w-6xl px-4 pb-6 pt-10 sm:px-6 sm:pt-16">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.small} className="card-clean rounded-2xl p-4 sm:p-6">
              <p className="display text-2xl text-[var(--accent)] sm:text-4xl">{f.big}</p>
              <p className="mt-2 text-sm font-semibold">{f.small}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">{f.note}</p>
            </div>
          ))}
        </div>
        <ul className="mt-6 flex flex-wrap justify-center gap-2">
          {REGIONS.map((r) => (
            <li key={r.name} className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold">
              <img src={r.flag} alt="" width={24} height={16} loading="lazy" className="h-3.5 w-5 rounded-sm object-cover" /> {r.name}
            </li>
          ))}
        </ul>
      </section>

      {/* Services as cards */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="kicker">Services</p>
          <h2 className="mt-3 text-3xl tracking-tight sm:text-5xl">Everything we host, with the starting specs</h2>
        </div>
        <Link href="/minecraft-hosting" className="card-clean group relative mb-5 flex flex-col gap-5 overflow-hidden rounded-3xl p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <img src="/images/minecraft-banner.webp" alt="" width={1280} height={715} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-60 transition duration-500 group-hover:scale-[1.03] dark:opacity-30 dark:group-hover:opacity-40" />
          <span className="absolute inset-0 bg-gradient-to-r from-[var(--card)] via-[var(--card)]/80 to-[var(--card)]/50" />
          <span className="relative max-w-xl">
            <span className="rounded-md bg-[var(--lime)] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#18240a]">Most popular</span>
            <span className="mt-4 block text-2xl font-semibold sm:text-3xl">Minecraft Hosting</span>
            <span className="mt-2 block text-sm leading-relaxed text-[var(--muted)]">Java &amp; Bedrock servers in India and Dubai. Example: {grove.name} · {grove.ram} RAM · {grove.cpu.replace(" vCPU", "")} CPU · {grove.nvme}.</span>
          </span>
          <span className="relative flex items-center gap-4 text-sm">
            <span className="text-[var(--muted)]">From <b className="text-xl text-[var(--ink)]">{formatPrice(sprout.price)}</b>/mo</span>
            <span className="btn-lime flex h-11 w-11 items-center justify-center rounded-xl"><ArrowUpRight className="h-5 w-5" /></span>
          </span>
        </Link>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <Link key={s.href} href={s.href} className="card-clean group flex flex-col rounded-3xl p-6">
                <span className="flex items-center text-[var(--accent)]"><Icon className="h-5 w-5 text-[var(--accent)]" /></span>
                <span className="mt-5 text-lg font-semibold">{s.title}</span>
                <span className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">{s.text}</span>
                <span className="mt-5 flex flex-wrap gap-2">
                  {(s.specs as [string, string][]).map(([k, v]) => (
                    <span key={k} className="rounded-lg bg-[var(--surface)] px-2.5 py-1 text-xs"><span className="text-[var(--muted)]">{k} </span><b>{v}</b></span>
                  ))}
                </span>
                <span className="mt-auto flex items-center justify-between pt-6 text-sm">
                  <span className="text-[var(--muted)]">from <b className="text-lg text-[var(--ink)]">{formatPrice(s.price)}</b>/mo</span>
                  <ArrowUpRight className="h-5 w-5 text-[var(--muted)] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                </span>
              </Link>
            );
          })}
        </div>
        <a href={catalog.discordUrl} target="_blank" rel="noopener noreferrer" className="mt-5 flex flex-col gap-2 rounded-2xl border border-dashed border-[var(--border)] p-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm"><b>Need something custom?</b> <span className="text-[var(--muted)]">Tell us the resources and software you want to run.</span></span>
          <span className="inline-flex items-center gap-2 text-sm font-bold text-[var(--accent)]"><MessageSquare className="h-4 w-4" /> Ask on Discord <ArrowUpRight className="h-4 w-4" /></span>
        </a>
      </section>

      {/* Entry plans */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="mb-10 max-w-3xl">
          <p className="kicker">Starting plans</p>
          <h2 className="mt-3 text-3xl tracking-tight sm:text-5xl">The smallest plan of each service, for the location and CPU you pick</h2>
          <p className="mt-3 text-sm text-[var(--muted)]">Every tier is on the <Link href="/pricing" className="font-semibold text-[var(--ink)] underline">pricing page</Link>.</p>
        </div>
        <EntryPlans />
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
          <div className="relative isolate overflow-hidden rounded-3xl border border-[var(--border)] px-6 py-16 text-center text-[var(--ink)]">
            <img src="/images/minecraft-banner.webp" alt="" width={1280} height={715} loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover" />
            <div className="absolute inset-0 -z-10 bg-white/75 dark:bg-slate-950/55" />
            <h2 className="text-3xl tracking-tight sm:text-4xl">Ready to start your <span className="serif-it font-normal">server?</span></h2>
            <p className="mt-2 text-sm text-[var(--muted)]">Order in billing, or ask our team on Discord which plan fits.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href={catalog.billingUrl} target="_blank" rel="noopener noreferrer" className="btn-lime inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-bold">Order in billing <ArrowUpRight className="h-4 w-4" /></a>
              <a href={catalog.discordUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-6 py-3 text-sm font-bold uppercase tracking-wide text-white dark:bg-white dark:text-slate-900">Join our Discord</a>
            </div>
          </div>
        </section>
      </div>
      </div>
    </div>
  );
}
