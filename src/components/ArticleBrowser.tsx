"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { Article } from "../data/articles";

const topic = (category: string) => category.replace(/ Guide$/, "");

export default function ArticleBrowser({ articles, base }: { articles: Article[]; base: string }) {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");
  const topics = ["All", ...Array.from(new Set(articles.map((a) => topic(a.category))))];
  const shown = articles.filter((a) => (active === "All" || topic(a.category) === active) && `${a.title} ${a.summary}`.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <section className="section">
      <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by title or topic" aria-label="Search articles" className="field w-full sm:max-w-md" />
      <div role="group" aria-label="Topic" className="mt-4 flex flex-wrap gap-2">
        {topics.map((t) => (
          <button key={t} type="button" aria-pressed={active === t} onClick={() => setActive(t)} className="choice">{t}</button>
        ))}
      </div>
      {shown.length === 0 && <p className="mt-10 text-[var(--muted)]">Nothing matches that search. Try another word or topic.</p>}
      <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
        {shown.map((a) => (
          <li key={a.slug} className="border-t border-[var(--border)]">
            <Link href={`${base}/${a.slug}`} className="group block h-full py-6">
              <h2 className="text-xl tracking-tight group-hover:text-[var(--accent)]">{a.title}</h2>
              <p className="mt-2 leading-relaxed text-[var(--muted)]">{a.summary}</p>
              <p className="mt-3 text-sm text-[var(--muted)]">{topic(a.category)}, {a.readTime}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
