import React from "react";
import Link from "next/link";
import catalog from "../data/catalog.json";
import JsonLd from "./JsonLd";
import Price from "./Price";
import PageIntro from "./PageIntro";
import SectionHead from "./SectionHead";
import Features from "./Features";
import Faq, { type FaqItem } from "./Faq";
import CtaBanner from "./CtaBanner";
import { orderUrl } from "../lib/order";
import { breadcrumbLd, productLd } from "../lib/seo";

type Plan = (typeof catalog.vpsPlans)[number];

export default function VpsFamilyPage(props: {
  title: string;
  lead: string;
  path: string;
  crumb: string;
  productName: string;
  productText: string;
  match: (p: Plan) => boolean;
  sections: { heading: string; body: string }[];
  faq: FaqItem[];
}) {
  const plans = catalog.vpsPlans.filter(props.match);
  const groups = new Map<string, Plan[]>();
  plans.forEach((p) => groups.set(`${p.location}|${p.processorFamily}`, [...(groups.get(`${p.location}|${p.processorFamily}`) ?? []), p]));

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "VPS Hosting", path: "/vps" }, { name: props.crumb, path: props.path }]),
          productLd({ name: props.productName, description: props.productText, path: props.path, prices: plans.map((p) => p.expectedSellingPrice), image: "/images/vps.webp" }),
        ]}
      />
      <PageIntro title={props.title} text={props.lead} />
      <section className="section">
        <SectionHead title="Plans and prices" text={<>Prices are per month. Compare every processor on the <Link href="/vps" className="link">VPS page</Link>, or read <Link href="/blog/how-to-choose-vps-location-and-cpu" className="link">how to choose a country and CPU</Link>.</>} />
        <div className="space-y-14">
          {[...groups.entries()].map(([key, list]) => {
            const [location, family] = key.split("|");
            return (
              <div key={key}>
                <h3 className="text-xl font-semibold tracking-tight">{family}, {location}</h3>
                {list[0].cpuModels?.length > 0 && <p className="mt-1 text-sm text-[var(--muted)]">Runs on {list[0].cpuModels.map((m) => m.name).join(", ")}{list[0].cpuModels.length > 1 ? ", depending on the node" : ""}.</p>}
                <ul className="mt-5 divide-y divide-[var(--border)] border-y border-[var(--border)]">
                  {list.map((p) => (
                    <li key={p.id} className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 py-4 sm:grid-cols-[1.2fr_2fr_5.5rem_8rem]">
                      <span className="font-semibold">{p.name}</span>
                      <span className="order-3 col-span-2 text-sm text-[var(--muted)] sm:order-none sm:col-span-1">{p.vCores} vCores, {p.ram} memory, {p.storage} NVMe, {p.bandwidth}</span>
                      <span className="text-right text-lg font-semibold tabular-nums"><Price inr={p.expectedSellingPrice} /></span>
                      <a href={orderUrl(p)} target="_blank" rel="noopener noreferrer" aria-label={`Order ${p.name}`} className="btn btn-secondary order-4 col-span-2 sm:order-none sm:col-span-1">Order now</a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <p className="mt-10 text-[var(--muted)]">Need cores that are not shared? See the <Link href="/vds-hosting" className="link">India VDS plans</Link>.</p>
      </section>
      <Features title="Is it right for you?" items={props.sections.map((s) => [s.heading, s.body])} />
      <Faq items={props.faq} />
      <CtaBanner href="/vps" action="Compare all VPS plans" />
    </>
  );
}
