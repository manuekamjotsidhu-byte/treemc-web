import React from "react";

export default function PanelHero() {
  return (
    <div className="mx-auto mt-12 max-w-5xl px-4 sm:px-6">
      <a href="https://panel.treemchost.pro" target="_blank" rel="noopener noreferrer" aria-label="Open the TreeMC panel" className="block overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl transition hover:-translate-y-0.5">
        <div className="flex items-center gap-1.5 border-b border-slate-800 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" /><span className="h-2.5 w-2.5 rounded-full bg-amber-400" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="ml-3 truncate text-[11px] text-slate-400">panel.treemchost.pro</span>
        </div>
        <img src="/panel/console.webp" alt="TreeMC game panel showing a running server console" width={1440} height={900} className="h-auto w-full" />
      </a>
    </div>
  );
}
