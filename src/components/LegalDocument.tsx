import React from "react";

interface SectionItem {
  id?: string;
  title: string;
  content?: string;
  paragraphs?: string[];
  items?: string[];
  subsections?: { title: string; content?: string; items?: string[] }[];
}

interface PolicyData {
  title: string;
  lastUpdated?: string;
  contactEmail?: string;
  intro?: string;
  sections: SectionItem[];
  downtimeTable?: { period?: string; credit?: string }[];
  qualifyingIncidents?: string[];
  notEligible?: string[];
  eligibilityRequirements?: string[];
}

export default function LegalDocument({ data }: { data: PolicyData }) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
        <header className="border-b border-[var(--border)] pb-8">
          <h1 className="h1">{data.title}</h1>
          <p className="mt-5 text-sm text-[var(--muted)]">
            {data.lastUpdated && <>Last updated {data.lastUpdated}. </>}
            {data.contactEmail && <>Questions: <a href={`mailto:${data.contactEmail}`} className="link">{data.contactEmail}</a></>}
          </p>
          {data.intro && <p className="mt-6 text-lg leading-relaxed text-[var(--muted)]">{data.intro}</p>}
        </header>

        {data.downtimeTable && data.downtimeTable.length > 0 && (
          <div className="mt-8 overflow-x-auto rounded-xl border border-[var(--border)]">
            <table className="w-full text-left text-sm">
              <thead className="bg-[var(--surface)] text-[var(--muted)]">
                <tr>
                  <th className="px-4 py-3">Downtime</th>
                  <th className="px-4 py-3">Service credit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {data.downtimeTable.map((row, idx) => (
                  <tr key={idx}>
                    <td className="px-4 py-3 font-semibold">{row.period}</td>
                    <td className="px-4 py-3 font-semibold text-[var(--accent)]">{row.credit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-10 space-y-10">
          {data.sections.map((sec, idx) => (
            <section key={sec.id || idx} className="space-y-3">
              <h2 className="text-xl">{sec.title}</h2>
              {sec.content && <p className="whitespace-pre-line leading-relaxed text-[var(--muted)]">{sec.content}</p>}
              {sec.paragraphs?.map((p, i) => (
                <p key={i} className="leading-relaxed text-[var(--muted)]">{p}</p>
              ))}
              {sec.items && sec.items.length > 0 && (
                <ul className="list-disc space-y-1.5 pl-5 leading-relaxed text-[var(--muted)]">
                  {sec.items.map((it, i) => <li key={i}>{it}</li>)}
                </ul>
              )}
              {sec.subsections?.map((sub, i) => (
                <div key={i} className="mt-5 border-l-2 border-[var(--border)] pl-5">
                  <h3 className="font-semibold">{sub.title}</h3>
                  {sub.content && <p className="mt-1.5 text-[var(--muted)]">{sub.content}</p>}
                  {sub.items && (
                    <ul className="mt-2 list-disc space-y-1 pl-5 leading-relaxed text-[var(--muted)]">
                      {sub.items.map((it, j) => <li key={j}>{it}</li>)}
                    </ul>
                  )}
                </div>
              ))}
            </section>
          ))}

          {data.qualifyingIncidents && (
            <section className="space-y-2">
              <h2 className="text-xl">Qualifying incidents</h2>
              <ul className="list-disc space-y-1.5 pl-5 leading-relaxed text-[var(--muted)]">
                {data.qualifyingIncidents.map((q, i) => <li key={i}>{q}</li>)}
              </ul>
            </section>
          )}

          {data.notEligible && (
            <section className="space-y-2">
              <h2 className="text-xl">What is not covered</h2>
              <ul className="list-disc space-y-1.5 pl-5 leading-relaxed text-[var(--muted)]">
                {data.notEligible.map((n, i) => <li key={i}>{n}</li>)}
              </ul>
            </section>
          )}
        </div>
    </article>
  );
}
