import React from "react";

const META: Record<string, { label: string; step2: string; step3: string }> = {
  vps: {
    label: "Cloud VPS",
    step2: "Pick your region (India, Germany, Singapore, USA, Canada) & OS template.",
    step3: "Receive full root SSH access and manage your KVM server over 1 Gbps ports.",
  },
  vds: {
    label: "India VDS",
    step2: "Choose Intel® Xeon® or AMD EPYC™ dedicated cores in Noida / Delhi.",
    step3: "Get 100% dedicated CPU threads, ECC memory, and 1 Gbps ports.",
  },
  rdp: {
    label: "Windows RDP",
    step2: "Pick Windows Server 2025/2022/2019 or Windows 10/11 in Noida, IN.",
    step3: "Connect via Remote Desktop with full Administrator access & 1 Gbps unmetered.",
  },
  bot: {
    label: "Bot Hosting",
    step2: "Choose your runtime egg (Node.js, Python, Java, Bun, Deno, or Go).",
    step3: "Deploy 24/7 on Pterodactyl Panel with Google Drive Cloud Backups.",
  },
  web: {
    label: "Web Hosting",
    step2: "Pick PHP-FPM + Nginx, Node.js / Next.js, Nginx Static, or LumenWeb.",
    step3: "Deploy on Pterodactyl Panel with SFTP & full console control.",
  },
};

export function ServicePageExtras({ variant }: { variant: "vps" | "vds" | "rdp" | "bot" | "web" }) {
  const m = META[variant];
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <section>
        <div className="mb-8 text-center">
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
    </div>
  );
}
