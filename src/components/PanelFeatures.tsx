"use client";

import React, { useState } from "react";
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
      <div className="mb-8 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Game panel</span>
        <h2 className="mt-1 text-3xl font-extrabold sm:text-4xl">Everything you need to <span className="serif-it font-normal">run it</span></h2>
      </div>
      <div className="grid gap-5 lg:grid-cols-[15rem_1fr]">
        <div className="grid grid-cols-2 gap-2 lg:flex lg:flex-col">
          {FEATURES.map((x) => (
            <button key={x.id} type="button" aria-pressed={x.id === active} onClick={() => setActive(x.id)} className={`flex items-center gap-2.5 rounded-2xl px-3.5 py-3 text-left text-sm font-semibold transition ${x.id === active ? "btn-lime" : "card-clean"}`}>
              <x.icon className="h-4 w-4 shrink-0" /> {x.label}
            </button>
          ))}
        </div>
        <div className="card-clean grid gap-6 rounded-3xl p-6 md:grid-cols-2">
          <div className="flex flex-col">
            <h3 className="text-xl font-extrabold">{f.label}</h3>
            <p className="mt-2 text-sm text-[var(--muted)]">{f.text}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {f.points.map((p) => (
                <li key={p} className="flex items-center gap-2"><Check className="h-4 w-4 shrink-0 text-emerald-500" /> {p}</li>
              ))}
            </ul>
            <Link href={`/guides/${f.guide}`} className="mt-5 inline-flex items-center gap-1 text-sm font-bold hover:underline">Read the guide <ArrowRight className="h-4 w-4" /></Link>
          </div>
          {PANEL_SHOTS[f.id] ? (
            <img src={PANEL_SHOTS[f.id]} alt={`TreeMC panel: ${f.label}`} loading="lazy" className="w-full self-center rounded-2xl border border-[var(--border)]" />
          ) : (
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950">
            <div className="flex gap-1.5 border-b border-slate-800 px-4 py-3"><span className="h-2.5 w-2.5 rounded-full bg-red-400" /><span className="h-2.5 w-2.5 rounded-full bg-amber-400" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /></div>
            <pre className="min-h-40 overflow-x-auto p-4 font-mono text-xs leading-7 text-emerald-300">{f.lines.join("\n")}</pre>
            <p className="px-4 pb-3 text-[10px] text-slate-500">Illustration</p>
          </div>
          )}
        </div>
      </div>
      <figure className="card-clean mt-6 overflow-hidden rounded-3xl p-3">
        <a href="https://panel.treemchost.pro" target="_blank" rel="noopener noreferrer">
          <img src="/panel/login.webp" alt="TreeMC panel sign-in page" width={1280} height={800} loading="lazy" className="h-auto w-full rounded-2xl" />
        </a>
        <figcaption className="px-2 pt-3 text-center text-sm font-semibold">Your panel at panel.treemchost.pro</figcaption>
      </figure>
    </section>
  );
}
