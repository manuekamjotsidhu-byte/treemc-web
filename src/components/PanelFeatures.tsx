"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Archive, CalendarClock, FolderOpen, Puzzle, RefreshCw, Terminal } from "lucide-react";
import { PANEL_SHOTS } from "../data/panel-shots";
import SectionHead from "./SectionHead";

const FEATURES = [
  { id: "console", label: "Live console", icon: Terminal, text: "Watch the server output, send commands, and start, restart or stop the server from your browser.", guide: "game-panel-basics" },
  { id: "files", label: "Files and SFTP", icon: FolderOpen, text: "Edit settings in the browser. Move large worlds over SFTP.", guide: "upload-files-with-sftp" },
  { id: "version", label: "Version changer", icon: RefreshCw, text: "Switch between Paper, Purpur, Fabric and more, then pick the version and build. Back up first.", guide: "change-minecraft-version" },
  { id: "plugins", label: "Plugins and mods", icon: Puzzle, text: "Search and install plugins, mods and modpacks where your server type supports them, or upload your own.", guide: "install-minecraft-plugins" },
  { id: "backups", label: "Backups", icon: Archive, text: "Create a backup when you want one and restore it from the panel. The number you can keep depends on your plan.", guide: "backups-and-google-drive" },
  { id: "schedules", label: "Schedules", icon: CalendarClock, text: "Set restarts, commands and backups to run on their own.", guide: "schedules-and-auto-restarts" },
];

export default function PanelFeatures() {
  const [active, setActive] = useState(FEATURES[0].id);
  const f = FEATURES.find((x) => x.id === active) ?? FEATURES[0];
  return (
    <section className="border-y border-[var(--border)] bg-[var(--surface)]">
      <div className="section">
        <SectionHead title="The panel you will use" text="Real screenshots. Server addresses are blurred." />
        <div role="group" aria-label="Panel feature" className="flex flex-wrap gap-2">
          {FEATURES.map((x) => (
            <button key={x.id} type="button" aria-pressed={x.id === active} onClick={() => setActive(x.id)} className="choice">
              <x.icon className="h-4 w-4" aria-hidden="true" /> {x.label}
            </button>
          ))}
        </div>
        <p className="mb-6 mt-6 max-w-2xl leading-relaxed">
          {f.text} <Link href={`/guides/${f.guide}`} className="link">Read the guide</Link>
        </p>
        <img src={PANEL_SHOTS[f.id]} alt={`TreeMC panel: ${f.label}`} width={1440} height={900} loading="lazy" className="h-auto w-full rounded-xl border border-[var(--border-strong)]" />
      </div>
    </section>
  );
}
