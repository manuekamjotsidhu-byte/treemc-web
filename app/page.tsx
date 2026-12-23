import React from "react";
import Link from "next/link";
import { Bot, Boxes, Cloud, Globe, HardDrive, Monitor, Pickaxe, Server, ShieldCheck, Swords, Wallet } from "lucide-react";
import catalog from "../src/data/catalog.json";
import { GAMES_CATALOG } from "../src/data/games";
import { REGIONS } from "../src/data/regions";
import { STARTING } from "../src/lib/starting";
import { inRegion, orderUrl } from "../src/lib/order";
import { faqLd, pageMeta } from "../src/lib/seo";
import JsonLd from "../src/components/JsonLd";
import Price from "../src/components/Price";
import SectionHead from "../src/components/SectionHead";
import PlanCard from "../src/components/PlanCard";
import MinecraftPlanFinder from "../src/components/MinecraftPlanFinder";
import WorkloadMarquee from "../src/components/WorkloadMarquee";
import TrustpilotCard from "../src/components/TrustpilotCard";
import Faq from "../src/components/Faq";
import CtaBanner from "../src/components/CtaBanner";

export const metadata = pageMeta({
  title: "TreeMC Host – Minecraft, Game Server & VPS Hosting in India",
  description:
    "TreeMC Host: Minecraft and game server hosting, cloud VPS, Windows RDP, Discord bot and web hosting. Servers in India, Dubai, Germany, Singapore, USA and Canada.",
  path: "/",
});

const FAQ = [
  { q: "Where are your servers?", a: "In six countries: India, Dubai, Germany, Singapore, USA and Canada. Minecraft and game servers run in India and Dubai. Cloud VPS runs in India, Germany, Singapore, the USA and Canada. Windows RDP and VDS run in India, and bot and web hosting in the USA." },
  { q: "Are DDoS protection and NVMe storage included?", a: "Yes. Every plan includes DDoS protection and NVMe SSD storage at no extra cost." },
  { q: "Which processor should I pick for Minecraft?", a: "Intel Xeon plans cost the least for the memory and suit survival servers. AMD EPYC is the middle option for plugin servers. AMD Ryzen 9 9950X is the best fit for modpacks and busy servers, and is sold in India." },
  { q: "How can I pay?", a: "Pay in rupees by UPI or FamPay. For other ways to pay, choose the Discord option on your invoice and our team will help you." },
  { q: "Can I upgrade later?", a: "Yes. Ask us on Discord or open a ticket and we will move you to a larger plan." },
  { q: "How fast is my server ready?", a: "Minecraft, bot and web hosting are created automatically after payment. Our team sets up Cloud VPS, VDS and Windows RDP." },
];

const SERVICES = [
  { icon: Pickaxe, title: "Minecraft", text: "Java and Bedrock, with plugins, mods and crossplay.", price: STARTING.minecraft, href: "/minecraft-hosting" },
  { icon: Swords, title: "Game servers", text: `${GAMES_CATALOG.length} games, from Palworld to Counter-Strike 2.`, price: STARTING.games, href: "/game-hosting" },
  { icon: Boxes, title: "Rust", text: "Oxide and uMod support, with your own wipe schedule.", price: STARTING.rust, href: "/rust-hosting" },
  { icon: Bot, title: "Discord bots", text: "Node.js, Python, Java and Go, always on.", price: STARTING.bot, href: "/bot-hosting" },
  { icon: Globe, title: "Websites", text: "PHP, Node.js and static sites.", price: STARTING.web, href: "/webhosting" },
  { icon: Cloud, title: "Cloud VPS", text: "Full root access in five countries.", price: STARTING.vps, href: "/vps" },
  { icon: Server, title: "India VDS", text: "CPU cores that only you use.", price: STARTING.vds, href: "/vds-hosting" },
  { icon: Monitor, title: "Windows RDP", text: "Windows desktop with admin access, in India.", price: STARTING.rdp, href: "/rdp-hosting" },
];

const PLANS: { id: string; sub: string; note?: string }[] = [
  { id: "mc-sprout", sub: "Try it out with friends" },
  { id: "mc-acorn", sub: "A small survival server", note: "Cheapest 4 GB plan" },
  { id: "mc-grove", sub: "Plugins and a regular community" },
  { id: "mc-canopy", sub: "Bigger worlds and more players" },
];

const HARDWARE = [
  { img: "/cpu/ryzen9.png", name: "AMD Ryzen 9 9950X", text: "Our fastest Minecraft option, for modpacks and busy servers.", where: "India" },
  { img: "/cpu/epyc.png", name: "AMD EPYC", text: "The middle option for plugin servers, and our widest VPS range.", where: "India, Dubai, Germany, Singapore, USA, Canada" },
  { img: "/cpu/intel.png", name: "Intel Xeon", text: "The lowest prices for the memory you get.", where: "India, Dubai, Germany" },
];

export default function HomePage() {
  const plans = PLANS.map((x) => ({ ...x, plan: inRegion(catalog.mcBudget.find((p) => p.id === x.id) ?? catalog.mcBudget[0], "India") }));

  return (
    <>
      <JsonLd data={faqLd(FAQ)} />

      {/* 1. Hero */}
      <section className="overflow-hidden border-b border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-24">
          <h1 className="h1">
            Pick your server.
            <br />
            We run it.
          </h1>
          <p className="lead mt-6 sm:text-lg">
            Minecraft, game and cloud servers from <Price inr={STARTING.bot} /> a month.
          </p>
          <Link href="/pricing" className="btn btn-primary mt-8 px-7 sm:min-h-[52px] sm:text-base">View plans</Link>
          {/* The panel is a dark interface, so the picture is the same in both themes. */}
          <div className="settle mt-12 aspect-[4/3] overflow-hidden rounded-t-xl border border-b-0 border-[var(--border-strong)] sm:mt-16 sm:aspect-[16/8.2]">
            {/* On phones, zoom in on the part that shows the software list. */}
            <img
              src="/panel/version.webp"
              alt="The TreeMC panel, on the page where you pick your Minecraft server software and version"
              width={1440}
              height={900}
              fetchPriority="high"
              className="h-auto w-[212%] max-w-none -translate-x-[21.5%] -translate-y-[12%] sm:w-full sm:translate-x-0 sm:translate-y-0"
            />
          </div>
        </div>
      </section>

      {/* 2. Trust strip */}
      <section aria-label="What every plan comes with" className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto grid max-w-6xl gap-x-10 gap-y-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.5fr_1fr_1fr_1.1fr]">
          <div>
            <p className="font-semibold">Six countries</p>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-[var(--muted)]">
              {REGIONS.map((r) => (
                <li key={r.name} className="inline-flex items-center gap-1.5">
                  <img src={r.flag} alt="" width={18} height={12} className="h-3 w-[18px] rounded-[2px] object-cover" /> {r.name}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="flex items-center gap-2 font-semibold"><ShieldCheck className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" /> DDoS protection</p>
            <p className="mt-2 text-sm text-[var(--muted)]">Included with every plan.</p>
          </div>
          <div>
            <p className="flex items-center gap-2 font-semibold"><HardDrive className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" /> NVMe storage</p>
            <p className="mt-2 text-sm text-[var(--muted)]">
              99.99% uptime target, <Link href="/sla" className="link">see the SLA</Link>.
            </p>
          </div>
          <div>
            <p className="flex items-center gap-2 font-semibold"><Wallet className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" /> UPI and FamPay</p>
            <p className="mt-2 text-sm text-[var(--muted)]">Or arrange payment on Discord.</p>
          </div>
        </div>
      </section>

      {/* 3. Services */}
      <section className="section">
        <SectionHead title="What we host" action={<Link href="/pricing" className="link inline-flex min-h-[44px] items-center">Compare all prices</Link>} />
        <ul className="grid gap-px overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <li key={s.href} className="bg-[var(--card)]">
              <Link href={s.href} className="group grid h-full grid-cols-[auto_1fr_auto] gap-x-4 p-5 transition-colors hover:bg-[var(--surface)] focus-visible:outline-offset-[-2px] sm:flex sm:flex-col sm:p-6">
                <s.icon className="mt-1 h-5 w-5 text-[var(--accent)] sm:mt-0" strokeWidth={1.75} aria-hidden="true" />
                <div className="sm:mt-5 sm:flex-1">
                  <h3 className="text-lg font-semibold group-hover:text-[var(--accent)]">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{s.text}</p>
                </div>
                <p className="text-right text-sm text-[var(--muted)] sm:mt-6 sm:text-left">
                  From <span className="block font-semibold tabular-nums text-[var(--ink)] sm:inline"><Price inr={s.price} /></span> <span className="hidden sm:inline">a month</span>
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <WorkloadMarquee />

      {/* 4. Minecraft plans */}
      <section className="border-y border-[var(--border)] bg-[var(--surface)]">
        <div className="section">
          <SectionHead
            title="Minecraft plans"
            text={<>Intel Xeon plans in India. Code <strong className="font-semibold text-[var(--ink)]">WELCOME10</strong> takes 10% off your first Minecraft or game server order.</>}
            action={<Link href="/minecraft-hosting" className="link inline-flex min-h-[44px] items-center">See every Minecraft plan</Link>}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {plans.map(({ id, sub, note, plan }) => (
              <PlanCard
                key={id}
                name={plan.name}
                sub={sub}
                price={plan.price}
                popular={id === "mc-grove"}
                label={note}
                href={orderUrl(plan, "India")}
                specs={[["ram", "Memory", plan.ram], ["cpu", "CPU", plan.cpu], ["storage", "Storage", plan.nvme], ["backup", "Backups", String(plan.backups)]]}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Plan finder */}
      <section className="section">
        <MinecraftPlanFinder />
      </section>

      {/* 6. Hardware and locations */}
      <section className="border-t border-[var(--border)]">
        <div className="section grid gap-x-16 gap-y-16 lg:grid-cols-2">
          <div>
            <h2 className="h2">The hardware</h2>
            <ul className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {HARDWARE.map((h) => (
                <li key={h.name} className="flex gap-5 py-6">
                  <img src={h.img} alt="" width={44} height={44} loading="lazy" className="h-11 w-11 shrink-0 rounded-lg object-contain" />
                  <div>
                    <h3 className="font-semibold">{h.name}</h3>
                    <p className="mt-1 leading-relaxed text-[var(--muted)]">{h.text}</p>
                    <p className="mt-2 text-sm text-[var(--muted)]">{h.where}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="h2">Where it runs</h2>
            <ul className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {REGIONS.map((r) => (
                <li key={r.name} className="flex items-center gap-4 py-[1.05rem]">
                  <img src={r.flag} alt="" width={27} height={18} loading="lazy" className="h-[18px] w-[27px] shrink-0 rounded-[3px] object-cover" />
                  <span className="w-24 shrink-0 font-semibold">{r.name}</span>
                  <span className="text-sm leading-snug text-[var(--muted)]">{r.services}</span>
                </li>
              ))}
            </ul>
            <Link href="/locations" className="link mt-4 inline-flex min-h-[44px] items-center">See the map</Link>
          </div>
        </div>
      </section>

      {/* 7. Reviews */}
      <div className="border-t border-[var(--border)]"><TrustpilotCard /></div>

      {/* 8. Questions and closing button */}
      <div className="border-t border-[var(--border)]"><Faq items={FAQ} /></div>
      <CtaBanner />
    </>
  );
}
