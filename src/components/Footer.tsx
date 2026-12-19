import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MessageSquare, Terminal } from "lucide-react";

export default function Footer() {
  return (
    <footer className="overflow-hidden border-t border-[var(--border)] bg-[var(--surface)] text-[var(--muted)]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 pt-14 pb-8 sm:grid-cols-2 lg:grid-cols-5 sm:px-6">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2 text-[var(--ink)]">
            <span className="relative inline-flex">
              <img width="28" height="28" loading="lazy" decoding="async" src="/treemc-icon.png" alt="TreeMC" className="h-7 w-7 rounded-lg" />
              <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute -top-2.5 -right-2 h-5 w-5 rotate-12 drop-shadow-sm">
                <path d="M4 15 C6 7, 13 4, 19 8 L17 15 Z" fill="#dc2626" />
                <rect x="3" y="14" width="16" height="3.5" rx="1.75" fill="#ffffff" />
                <circle cx="19.5" cy="8.5" r="2.2" fill="#ffffff" />
              </svg>
            </span>
            <span className="text-base font-extrabold tracking-tight">
              <span>Tree</span><span className="text-blue-600 dark:text-blue-400">MC</span>
            </span>
          </div>
          <p className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
            Happy Holidays · 15% off annual plans
          </p>
          <p className="mt-3 text-xs leading-relaxed">
            Minecraft, game, bot and web hosting, Cloud VPS and Windows RDP across India, Singapore, Germany, USA, Canada, and Dubai.
          </p>
          <a
            href="https://panel.treemchost.pro"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-lime mt-4 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold"
          >
            Open panel <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <div className="mt-3 flex items-center gap-2">
            <a href="mailto:support@treemchost.pro" aria-label="Email support" className="inline-flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] hover:opacity-80">
              <Mail className="h-4 w-4" />
            </a>
            <a href="https://discord.gg/wbH8ZVAsYg" target="_blank" rel="noopener noreferrer" aria-label="Discord" className="inline-flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] hover:opacity-80">
              <MessageSquare className="h-4 w-4" />
            </a>
            <a href="https://panel.treemchost.pro" target="_blank" rel="noopener noreferrer" aria-label="Control panel" className="inline-flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] hover:opacity-80">
              <Terminal className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--ink)]">Hosting</h3>
          <ul className="mt-3 space-y-2 text-xs">
            <li><Link href="/game-hosting" className="hover:text-[var(--ink)]">Game Hosting</Link></li>
            <li><Link href="/game-hosting#minecraft" className="hover:text-[var(--ink)]">Minecraft (Subcategory)</Link></li>
            <li><Link href="/rust-hosting" className="hover:text-[var(--ink)]">Rust Hosting</Link></li>
            <li><Link href="/bot-hosting" className="hover:text-[var(--ink)]">Bot Hosting</Link></li>
            <li><Link href="/webhosting" className="hover:text-[var(--ink)]">Web Hosting</Link></li>
            <li><Link href="/pricing" className="hover:text-[var(--ink)]">All Pricing</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--ink)]">Servers</h3>
          <ul className="mt-3 space-y-2 text-xs">
            <li><Link href="/vps" className="hover:text-[var(--ink)]">Cloud VPS (5 Countries)</Link></li>
            <li><Link href="/vps/amd-epyc" className="hover:text-[var(--ink)]">AMD EPYC VPS</Link></li>
            <li><Link href="/vps/intel-xeon" className="hover:text-[var(--ink)]">Intel Xeon VPS</Link></li>
            <li><Link href="/vds-hosting" className="hover:text-[var(--ink)]">India VDS Hosting</Link></li>
            <li><Link href="/rdp-hosting" className="hover:text-[var(--ink)]">Windows VPS (RDP)</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--ink)]">Guides</h3>
          <ul className="mt-3 space-y-2 text-xs">
            <li><Link href="/guides/setup-geysermc-java-bedrock-crossplay" className="hover:text-[var(--ink)]">Bedrock crossplay (Geyser)</Link></li>
            <li><Link href="/guides/optimize-papermc-tps" className="hover:text-[var(--ink)]">Optimize PaperMC TPS</Link></li>
            <li><Link href="/guides/host-discord-bot-24-7" className="hover:text-[var(--ink)]">Host a Discord bot 24/7</Link></li>
            <li><Link href="/guides/run-mt5-24-7-on-windows-rdp" className="hover:text-[var(--ink)]">Run MT5 on Windows RDP</Link></li>
            <li><Link href="/guides" className="font-semibold text-[var(--ink)] hover:underline">All guides</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--ink)]">Legal &amp; Company</h3>
          <ul className="mt-3 space-y-2 text-xs">
            <li><Link href="/about" className="hover:text-[var(--ink)]">About us</Link></li>
            <li><Link href="/support" className="hover:text-[var(--ink)]">Support</Link></li>
            <li><Link href="/contact" className="hover:text-[var(--ink)]">Contact</Link></li>
            <li><Link href="/games" className="hover:text-[var(--ink)]">Games &amp; software</Link></li>
            <li><Link href="/locations" className="hover:text-[var(--ink)]">Locations</Link></li>
            <li><Link href="/blog" className="hover:text-[var(--ink)]">Blog</Link></li>
            <li><Link href="/terms" className="hover:text-[var(--ink)]">Terms of Service</Link></li>
            <li><Link href="/privacy" className="hover:text-[var(--ink)]">Privacy Policy</Link></li>
            <li><Link href="/refund-policy" className="hover:text-[var(--ink)]">Refund Policy</Link></li>
            <li><Link href="/sla" className="hover:text-[var(--ink)]">Uptime SLA</Link></li>
            <li><Link href="/aup" className="hover:text-[var(--ink)]">Acceptable Use</Link></li>
          </ul>
        </div>
      </div>

      {/* Giant TREEMC Watermark */}
      <div className="mx-auto max-w-6xl px-4 pt-4 pb-6 text-center sm:px-6">
        <div
          aria-hidden="true"
          className="select-none text-[clamp(4.2rem,17vw,12.5rem)] font-black leading-[0.88] tracking-tighter text-slate-900/[0.05] dark:text-white/[0.04]"
        >
          TREEMC
        </div>
        <p className="mt-4 text-[11px] text-[var(--muted)]">
          © {new Date().getFullYear()} TreeMC Host · support@treemchost.pro
        </p>
        <p className="mt-2 max-w-3xl text-[10px] leading-relaxed text-[var(--muted)]">
          Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft. Minecraft is a trademark of Mojang Synergies AB.
          Home page images: &ldquo;Diagonal obsidian bridge over water&rdquo; by KittyKot (<a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>);
          &ldquo;Minecraft - Taiga&rdquo; by Xbox M&eacute;xico (<a className="underline" href="https://creativecommons.org/licenses/by/3.0" target="_blank" rel="noopener noreferrer">CC BY 3.0</a>); server racks at NERSC (CC0). Via Wikimedia Commons.
        </p>
      </div>
    </footer>
  );
}
