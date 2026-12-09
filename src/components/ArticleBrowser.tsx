"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import type { Article } from "../data/articles";

const topic = (category: string) => category.replace(/ Guide$/, "");

export default function ArticleBrowser({ articles, base, action }: { articles: Article[]; base: string; action: string }) {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");
  const topics = ["All", ...Array.from(new Set(articles.map((a) => topic(a.category))))];
  const shown = articles.filter(
    (a) => (active === "All" || topic(a.category) === active) && `${a.title} ${a.summary}`.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div>
      <label className="card-clean mx-auto mb-4 flex max-w-md items-center gap-2 rounded-2xl px-4 py-2.5">
        <Search className="h-4 w-4 shrink-0 text-[var(--muted)]" />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" aria-label="Search articles" className="w-full bg-transparent text-sm outline-none" />
      </label>
      <div className="mb-8 flex gap-1 overflow-x-auto border-b border-[var(--border)]">
        {topics.map((t) => (
          <button key={t} type="button" onClick={() => setActive(t)} className={`-mb-px shrink-0 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-bold uppercase tracking-wide transition ${active === t ? "border-[var(--lime)] text-[var(--ink)]" : "border-transparent text-[var(--muted)] hover:text-[var(--ink)]"}`}>
            {t}
          </button>
        ))}
      </div>
      {shown.length === 0 && <p className="text-center text-sm text-[var(--muted)]">Nothing matches that search.</p>}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((a) => (
          <Link key={a.slug} href={`${base}/${a.slug}`} className="card-clean group flex flex-col justify-between rounded-3xl p-6 transition hover:-translate-y-0.5">
            <div>
              <div className="flex items-center justify-between text-xs text-[var(--muted)]">
                <span className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 font-semibold">{a.category}</span>
                <span>{a.readTime}</span>
              </div>
              <h2 className="mt-4 text-lg group-hover:underline">{a.title}</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">{a.summary}</p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1 text-xs font-bold">
              {action} <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
