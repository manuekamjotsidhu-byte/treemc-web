import React from "react";

/** Left-aligned page header on a tinted band, used by info pages. */
export default function PageIntro({ kicker, title, text }: { kicker: string; title: React.ReactNode; text: string }) {
  return (
    <div className="band">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <p className="kicker">{kicker}</p>
        <h1 className="mt-4 max-w-3xl text-4xl sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">{text}</p>
      </div>
    </div>
  );
}
