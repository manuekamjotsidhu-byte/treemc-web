import React from "react";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import catalog from "../data/catalog.json";

const META: Record<string, { label: string; step2: string; step3: string; ctaTitle: string; ctaDesc: string }> = {
  vps: {
    label: "Cloud VPS",
    step2: "Pick your region (India, Germany, Singapore, USA, Canada) & OS template.",
    step3: "Receive full root SSH access and manage your KVM server over 1 Gbps ports.",
    ctaTitle: "Ready to deploy your Cloud VPS?",
    ctaDesc: "Root KVM VPS plans start at ₹359/month across 5 countries.",
  },
  vds: {
    label: "India VDS",
    step2: "Choose Intel® Xeon® or AMD EPYC™ dedicated cores in Noida / Delhi.",
    step3: "Get 100% dedicated CPU threads, ECC memory, and 1 Gbps ports.",
    ctaTitle: "Ready for dedicated VDS power?",
    ctaDesc: "Dedicated Intel Xeon & AMD EPYC VDS plans start at ₹1,699/month.",
  },
  rdp: {
    label: "Windows RDP",
    step2: "Pick Windows Server 2025/2022/2019 or Windows 10/11 in Noida, IN.",
    step3: "Connect via Remote Desktop with full Administrator access & 1 Gbps unmetered.",
    ctaTitle: "Ready to launch your Windows RDP?",
    ctaDesc: "Enterprise Noida RDP plans start at ₹685/month up to 64 GB ECC.",
  },
  bot: {
    label: "Bot Hosting",
    step2: "Choose your runtime egg (Node.js, Python, Java, Bun, Deno, or Go).",
    step3: "Deploy 24/7 on Pterodactyl Panel with Google Drive Cloud Backups.",
    ctaTitle: "Ready to host your bot 24/7?",
    ctaDesc: "Always-on bot hosting starts at ₹49/month with instant Pterodactyl setup.",
  },
  web: {
    label: "Web Hosting",
    step2: "Pick PHP-FPM + Nginx, Node.js / Next.js, Nginx Static, or LumenWeb.",
    step3: "Deploy on Dubai AMD EPYC via Pterodactyl Panel with SFTP & AutoSSL.",
    ctaTitle: "Ready to launch your website?",
    ctaDesc: "Dubai AMD NVMe web hosting starts at ₹59/month on Pterodactyl Panel.",
  },
};

export function ServicePageExtras({ variant }: { variant: "vps" | "vds" | "rdp" | "bot" | "web" }) {
  const m = META[variant];
  return (
    <div className="space-y-14 mt-14">
      <section>
        <div className="mb-6">
          <span className="inline-block rounded-lg bg-[#d4f45a] px-3 py-1 text-xs font-bold text-[#18240a]">
            How to start
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight">
            Online in <span className="serif-it font-normal">three steps</span>
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            { num: "1", title: "Pick a plan", desc: `Compare ${m.label} specs and select the tier that fits your workload.` },
            { num: "2", title: "Configure in billing", desc: m.step2 },
            { num: "3", title: "Deploy & manage", desc: m.step3 },
          ].map((step) => (
            <div key={step.num} className="card-clean rounded-3xl p-6 relative overflow-hidden">
              <span className="serif-it absolute top-3 right-5 text-4xl text-[var(--muted)]/20 select-none">
                {step.num}
              </span>
              <h3 className="text-base font-bold">{step.title}</h3>
              <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-[#0d1117] p-8 sm:p-10 text-center text-white shadow-lg border border-white/10">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{m.ctaTitle}</h2>
        <p className="mt-2 text-sm text-slate-300">{m.ctaDesc}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={catalog.billingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-lime inline-flex items-center gap-2 rounded-xl px-6 py-3 text-xs font-bold"
          >
            Order in billing <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={catalog.discordUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-6 py-3 text-xs font-bold text-white hover:bg-white/15"
          >
            <MessageSquare className="h-4 w-4" /> Ask on Discord
          </a>
        </div>
      </section>
    </div>
  );
}
