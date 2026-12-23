"use client";

import React, { useEffect, useState } from "react";
import { Terminal } from "lucide-react";

type State = "running" | "starting" | "stopping" | "offline";

const INFO: Record<State, { label: string; dot: string; line: string }> = {
  running: { label: "Running", dot: "bg-lime-300", line: "Server is running" },
  starting: { label: "Starting", dot: "bg-amber-300 animate-pulse", line: "Starting the server..." },
  stopping: { label: "Stopping", dot: "bg-amber-300 animate-pulse", line: "Saving and stopping..." },
  offline: { label: "Offline", dot: "bg-rose-400", line: "Server is offline" },
};

/** Phone-style demo of the panel's power buttons. It controls no real server. */
export default function PanelDemo({ name, ram }: { name: string; ram: string }) {
  const [state, setState] = useState<State>("running");
  const [restarting, setRestarting] = useState(false);

  useEffect(() => {
    if (state === "starting") {
      const t = setTimeout(() => setState("running"), 1600);
      return () => clearTimeout(t);
    }
    if (state === "stopping") {
      const t = setTimeout(() => {
        setState(restarting ? "starting" : "offline");
        setRestarting(false);
      }, 1200);
      return () => clearTimeout(t);
    }
  }, [state, restarting]);

  const btn = "rounded-xl px-4 py-2 transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-40";
  const info = INFO[state];

  return (
    <div className="mx-auto w-full max-w-md rounded-t-[2.5rem] border-[10px] border-b-0 border-slate-950 bg-gradient-to-b from-emerald-700 to-emerald-900 text-white shadow-2xl">
      <div className="mx-auto mt-2 h-5 w-28 rounded-full bg-slate-950" />
      <div className="p-5 pb-0">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] text-white/70">Panel preview · demo</p>
            <p className="text-sm font-bold">{name} · Minecraft</p>
          </div>
          <span role="status" className="inline-flex items-center gap-1.5 rounded-full bg-black/30 px-2.5 py-1 text-[11px] font-semibold">
            <span className={`h-2 w-2 rounded-full ${info.dot}`} /> {info.label}
          </span>
        </div>
        <p className="mt-4 text-5xl font-semibold tracking-tight">
          {ram}
          <span className="ml-1 text-lg">GB RAM</span>
        </p>
        <div className="mt-4 flex gap-2 text-xs font-bold">
          <button type="button" className={`btn-lime ${btn}`} disabled={state !== "offline"} onClick={() => setState("starting")}>
            Start
          </button>
          <button
            type="button"
            className={`bg-white text-slate-900 ${btn}`}
            disabled={state !== "running"}
            onClick={() => {
              setRestarting(true);
              setState("stopping");
            }}
          >
            Restart
          </button>
          <button type="button" className={`bg-rose-500 text-white ${btn}`} disabled={state !== "running"} onClick={() => setState("stopping")}>
            Stop
          </button>
        </div>
        <p className="mt-3 truncate rounded-lg bg-black/30 px-3 py-2 font-mono text-[11px] text-white/80">&gt; {info.line}</p>
        <div className="mt-4 rounded-t-3xl bg-white p-4 pb-8 text-slate-900">
          <p className="text-xs font-bold">In your panel</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {["Live console", "Files & SFTP", "Backups", "Version changer", "Plugins & mods", "Schedules"].map((t) => (
              <span key={t} className="flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-3 text-[11px] font-semibold">
                <Terminal className="h-3.5 w-3.5 shrink-0 text-emerald-700" /> {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
