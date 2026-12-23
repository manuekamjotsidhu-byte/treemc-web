import React from "react";

/** The one page header used on every page except the homepage. */
export default function PageIntro({ title, text, image, imageAlt = "", children }: { title: React.ReactNode; text: React.ReactNode; image?: string; imageAlt?: string; children?: React.ReactNode }) {
  const photo = image && /\.(jpg|webp)$/.test(image);
  return (
    <header className="border-b border-[var(--border)]">
      <div className={`mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 ${image ? "grid items-center gap-10 lg:grid-cols-[1.35fr_1fr]" : ""}`}>
        <div>
          <h1 className="h1 max-w-3xl">{title}</h1>
          <p className="lead mt-5 sm:text-lg">{text}</p>
          {children && <div className="mt-8">{children}</div>}
        </div>
        {image && (
          <img src={image} alt={imageAlt} width={640} height={360} fetchPriority="high" className={`aspect-video w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] ${photo ? "object-cover" : "object-contain p-10"}`} />
        )}
      </div>
    </header>
  );
}
