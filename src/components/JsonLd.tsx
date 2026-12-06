/** Renders one or more JSON-LD blocks. Skips anything null so pages can pass optional data. */
export default function JsonLd({ data }: { data: (object | null | undefined) | (object | null | undefined)[] }) {
  const list = (Array.isArray(data) ? data : [data]).filter(Boolean) as object[];
  return (
    <>
      {list.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, "\\u003c") }} />
      ))}
    </>
  );
}
