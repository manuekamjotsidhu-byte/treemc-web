import React from "react";
import Link from "next/link";
import catalog from "../data/catalog.json";

/** The closing call to action on every page. */
export default function CtaBanner({ title = "Ready to start your server?", href = "/pricing", action = "View plans" }: { title?: string; href?: string; action?: string }) {
  return (
    <section className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8 px-4 py-16 sm:px-6">
        <div>
          <h2 className="h2">{title}</h2>
          <p className="lead mt-3">
            Not sure which plan fits? <a href={catalog.discordUrl} target="_blank" rel="noopener noreferrer" className="link">Ask us on Discord</a> before you buy.
          </p>
        </div>
        <Link href={href} className="btn btn-primary">{action}</Link>
      </div>
    </section>
  );
}
