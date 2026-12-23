import React from "react";
import Link from "next/link";
import catalog from "../data/catalog.json";

const COLUMNS: { title: string; links: [string, string][] }[] = [
  {
    title: "Hosting",
    links: [["Minecraft", "/minecraft-hosting"], ["Game servers", "/game-hosting"], ["Rust", "/rust-hosting"], ["Discord bots", "/bot-hosting"], ["Websites", "/webhosting"], ["Pricing", "/pricing"]],
  },
  {
    title: "Servers",
    links: [["Cloud VPS", "/vps"], ["AMD EPYC VPS", "/vps/amd-epyc"], ["Intel Xeon VPS", "/vps/intel-xeon"], ["India VDS", "/vds-hosting"], ["Windows RDP", "/rdp-hosting"], ["Locations", "/locations"]],
  },
  {
    title: "Help",
    links: [["Support", "/support"], ["Contact", "/contact"], ["Guides", "/guides"], ["Blog", "/blog"], ["Games and software", "/games"], ["Server status", "https://status.treemchost.pro"]],
  },
  {
    title: "Company",
    links: [["About us", "/about"], ["Terms of Service", "/terms"], ["Privacy Policy", "/privacy"], ["Refund Policy", "/refund-policy"], ["Uptime SLA", "/sla"], ["Acceptable Use", "/aup"]],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] text-sm text-[var(--muted)]">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-8 gap-y-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.6fr_repeat(4,1fr)]">
        <div className="col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2.5 text-[var(--ink)]">
            <img width="32" height="32" loading="lazy" decoding="async" src="/treemc-icon.png" alt="" className="h-8 w-8 object-contain" />
            <span className="text-base font-semibold">TreeMC Host</span>
          </div>
          <p className="mt-4 max-w-xs leading-relaxed">Minecraft, game, bot and web hosting, Cloud VPS and Windows RDP in six countries.</p>
          <ul className="mt-4 space-y-1">
            <li><a href={`mailto:${catalog.email}`} className="inline-flex min-h-[32px] items-center hover:text-[var(--ink)]">{catalog.email}</a></li>
            <li><a href={catalog.discordUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[32px] items-center hover:text-[var(--ink)]">Discord</a></li>
            <li><a href={catalog.panelUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[32px] items-center hover:text-[var(--ink)]">Game panel</a></li>
          </ul>
        </div>
        {COLUMNS.map((c) => (
          <div key={c.title}>
            <h2 className="text-sm font-semibold tracking-normal text-[var(--ink)]">{c.title}</h2>
            <ul className="mt-3 space-y-1">
              {c.links.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="inline-flex min-h-[32px] items-center hover:text-[var(--ink)]">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-4 py-6 text-xs leading-relaxed sm:px-6">
          <p>© {new Date().getFullYear()} TreeMC Host. Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft. Minecraft is a trademark of Mojang Synergies AB.</p>
        </div>
      </div>
    </footer>
  );
}
