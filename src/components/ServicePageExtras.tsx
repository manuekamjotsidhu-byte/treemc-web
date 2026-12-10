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
        <div className="mb-8">
          <p className="kicker">How to start</p>
          <h2 className="mt-1 text-3xl sm:text-4xl">Online in <span className="serif-it">three steps</span></h2>
        </div>
        <ol className="grid gap-5 md:grid-cols-3">
          {[
            { title: "Pick a plan", desc: `Compare ${m.label} specs and select the tier that fits your workload.` },
            { title: "Configure in billing", desc: m.step2 },
            { title: "Deploy & manage", desc: m.step3 },
          ].map((step, i) => (
            <li key={step.title} className="card-clean rounded-3xl p-6">
              <span className="display text-4xl text-[var(--accent)]">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-base font-bold">{step.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{step.desc}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
