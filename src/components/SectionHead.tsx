import React from "react";

/** The one section heading used on every page. */
export default function SectionHead({ title, text, action, id }: { title: React.ReactNode; text?: React.ReactNode; action?: React.ReactNode; id?: string }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div>
        <h2 id={id} className="h2">{title}</h2>
        {text && <p className="lead mt-3">{text}</p>}
      </div>
      {action}
    </div>
  );
}
