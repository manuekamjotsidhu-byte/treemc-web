"use client";

import React, { useState } from "react";
import SlidingTabs from "./SlidingTabs";
import Link from "next/link";
import { PANEL_SHOTS } from "../data/panel-shots";
import { Archive, ArrowRight, CalendarClock, Check, FolderOpen, Puzzle, RefreshCw, Terminal } from "lucide-react";

const FEATURES = [
  { id: "console", label: "Live console", icon: Terminal, text: "Watch server output and control power from the browser.", points: ["Start, restart and stop", "Send commands live", "Read errors as they happen"], guide: "game-panel-basics", lines: ["> server starting…", "[INFO] Loading world", "[INFO] Done! For help, type \"help\"", "> whitelist on"] },
  { id: "files", label: "Files & SFTP", icon: FolderOpen, text: "Edit configs online or move large worlds over SFTP.", points: ["Browser file editor", "SFTP access", "Archive and extract"], guide: "upload-files-with-sftp", lines: ["/plugins", "/world", "server.properties", "eula.txt"] },
  { id: "version", label: "Version changer", icon: RefreshCw, text: "Switch server software and Minecraft version on supported servers.", points: ["Paper, Purpur, Fabric and more", "Pick version and build", "Back up before switching"], guide: "change-minecraft-version", lines: ["Software   Paper", "Version    select…", "Build      latest", "[ Install ]"] },
  { id: "plugins", label: "Plugins & mods", icon: Puzzle, text: "Add plugins, mods and modpacks where your server type supports them.", points: ["Plugin and mod tabs", "Modpack installs", "Manual uploads too"], guide: "install-minecraft-plugins", lines: ["/plugins", "  EssentialsX.jar", "  LuckPerms.jar", "  Geyser-Spigot.jar"] },
  { id: "backups", label: "Backups", icon: Archive, text: "Create restore points, with Google Drive copies where available.", points: ["On-demand backups", "Restore from the panel", "Limits depend on your plan"], guide: "backups-and-google-drive", lines: ["Backups", "  before-update", "  weekly", "[ Create backup ]"] },
  { id: "schedules", label: "Schedules", icon: CalendarClock, text: "Automate restarts, commands and backups.", points: ["Cron-style timing", "Chained tasks", "Run now to test"], guide: "schedules-and-auto-restarts", lines: ["Daily restart  05:00", "1  say Restarting soon", "2  wait 60s", "3  restart"] },
];

export default function PanelFeatures() {
  const [active, setActive] = useState(FEATURES[0].id);
  const f = FEATURES.find((x) => x.id === active) ?? FEATURES[0];
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--muted)]">Game panel</span>
        <h2 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">Everything you need to run your server</h2>
      </div>
      <div className="grid gap-5 lg:grid-cols-[15rem_1fr]">
        <SlidingTabs
          label="Panel feature"
          tabs={FEATURES.map((x) => ({ id: x.id, label: x.label, iconNode: <x.icon className="h-4 w-4 shrink-0" /> }))}
          active={f.id}
          onChange={(id) => setActive(id as typeof active)}
          className="grid grid-cols-2 gap-2 lg:flex lg:flex-col"
          tabClass="min-h-[44px] rounded-xl border px-3.5 py-2.5 text-left"
          activeText="border-transparent text-[var(--lime-ink)]"
          idleClass="border-[var(--border)] bg-[var(--card)]"
          markerClass="rounded-xl bg-[var(--lime)]"
        />
        <div className="card-clean min-w-0 rounded-2xl p-5 sm:p-6">
          <div key={f.id} className="swap-kids grid gap-6">
          <div className="flex flex-col">
            <h3 className="text-xl font-extrabold">{f.label}</h3>
            <p className="mt-2 text-sm text-[var(--muted)]">{f.text}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {f.points.map((p) => (
                <li key={p} className="flex items-center gap-2"><Check className="h-4 w-4 shrink-0 text-emerald-500" /> {p}</li>
              ))}
            </ul>
            <Link href={`/guides/${f.guide}`} className="mt-5 inline-flex min-h-[44px] items-center gap-1 self-start text-sm font-bold hover:underline">Read the guide <ArrowRight className="h-4 w-4" /></Link>
          </div>
          {PANEL_SHOTS[f.id] && (
            <a href={PANEL_SHOTS[f.id]} target="_blank" rel="noopener noreferrer" title="Open full size">
              <img src={PANEL_SHOTS[f.id]} alt={`TreeMC panel: ${f.label}`} width={1440} height={900} loading="lazy" className="h-auto w-full rounded-xl border border-[var(--border)]" />
            </a>
          )}
          </div>
        </div>
      </div>
    </section>
  );
}
