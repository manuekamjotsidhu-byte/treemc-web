import Link from "next/link";
import catalog from "../data/catalog.json";
import JsonLd from "./JsonLd";
import Price from "./Price";
import PageIntro from "./PageIntro";
import { FaqSection, CtaBanner } from "./ServiceDetails";
import { orderUrl } from "../lib/order";
import { breadcrumbLd, productLd } from "../lib/seo";

type Plan = (typeof catalog.vpsPlans)[number];
export type Faq = { q: string; a: string };

export default function VpsFamilyPage(props: {
  kicker: string;
  title: React.ReactNode;
  lead: string;
  path: string;
  crumb: string;
  productName: string;
  productText: string;
  match: (p: Plan) => boolean;
  sections: { heading: string; body: string }[];
  faq: Faq[];
  vds?: { title: string; match: (p: (typeof catalog.vdsPlans)[number]) => boolean };
}) {
  const plans = catalog.vpsPlans.filter(props.match);
  const groups = new Map<string, Plan[]>();
  plans.forEach((p) => groups.set(`${p.location}|${p.processorFamily}`, [...(groups.get(`${p.location}|${p.processorFamily}`) ?? []), p]));
  const vds = props.vds ? catalog.vdsPlans.filter(props.vds.match) : [];

  return (
    <div>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "VPS Hosting", path: "/vps" }, { name: props.crumb, path: props.path }]),
          productLd({ name: props.productName, description: props.productText, path: props.path, prices: plans.map((p) => p.expectedSellingPrice), image: "/images/vps.webp" }),
        ]}
      />
      <PageIntro kicker={props.kicker} title={props.title} text={props.lead} />

      <div className="mx-auto max-w-5xl px-4 pt-10 sm:px-6">
        <h2 className="text-2xl font-semibold">Plans and prices</h2>
        <p className="mt-2 text-sm text-[var(--muted)]">Prices are per month. Every row links to the exact plan in our billing portal.</p>
        {[...groups.entries()].map(([key, list]) => {
          const [location, family] = key.split("|");
          return (
            <div key={key} className="mt-8">
              <h3 className="text-lg font-bold">{family} · {location}</h3>
              {list[0].cpuModels && list[0].cpuModels.length > 0 && (
                <p className="mt-1 text-xs text-[var(--muted)]">Processors: {list[0].cpuModels.map((m) => m.name).join("; ")}</p>
              )}
              <div className="card-clean relative mt-3 overflow-x-auto rounded-2xl">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead className="text-xs uppercase tracking-wider text-[var(--muted)]">
                    <tr><th className="p-3">Plan</th><th className="p-3">vCores</th><th className="p-3">RAM</th><th className="p-3">Storage</th><th className="p-3">Bandwidth</th><th className="p-3">Price</th><th className="p-3"><span className="sr-only">Order</span></th></tr>
                  </thead>
                  <tbody>
                    {list.map((p) => (
                      <tr key={p.id ?? p.name} className="border-t border-[var(--border)]">
                        <td className="p-3 font-semibold">{p.name}</td>
                        <td className="p-3">{p.vCores}</td>
                        <td className="p-3">{p.ram}</td>
                        <td className="p-3">{p.storage}</td>
                        <td className="p-3">{p.bandwidth}</td>
                        <td className="p-3 font-bold"><Price inr={p.expectedSellingPrice} /></td>
                        <td className="p-3"><a href={orderUrl(p)} target="_blank" rel="noopener noreferrer" className="btn btn-line min-h-9 px-4 text-[13px]">Order now</a></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })}

        {vds.length > 0 && props.vds && (
          <div className="mt-10">
            <h3 className="text-lg font-bold">{props.vds.title}</h3>
            <p className="mt-1 text-sm text-[var(--muted)]">Need dedicated vCores instead of shared ones? See the <Link href="/vds-hosting" className="font-semibold hover:underline">VDS plans</Link>: {vds.map((v) => v.name.replace(/[—-]\s*/g, "")).join(", ")}.</p>
          </div>
        )}

        <p className="mt-8 text-sm text-[var(--muted)]">
          Compare every location and processor on the <Link href="/vps" className="font-bold hover:underline">VPS hosting page</Link>, or read how to choose in <Link href="/blog/how-to-choose-vps-location-and-cpu" className="font-bold hover:underline">choosing a VPS region and CPU</Link>.
        </p>
      </div>
      <div className="mx-auto max-w-4xl space-y-8 px-4 pt-12 sm:px-6">
        {props.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-xl font-semibold">{s.heading}</h2>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[var(--muted)]">{s.body}</p>
          </section>
        ))}
      </div>
      <FaqSection items={props.faq} title="Questions about this VPS" />
      <CtaBanner />
    </div>
  );
}
