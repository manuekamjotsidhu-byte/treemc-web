import React from "react";
import Link from "next/link";
import PageIntro from "../../src/components/PageIntro";
import SectionHead from "../../src/components/SectionHead";
import CreatorsSection from "../../src/components/CreatorsSection";
import BuyWithConfidence from "../../src/components/BuyWithConfidence";
import CtaBanner from "../../src/components/CtaBanner";
import { pageMeta, breadcrumbLd } from "../../src/lib/seo";
import JsonLd from "../../src/components/JsonLd";

export const metadata = pageMeta({
  title: "About TreeMC Host – Who We Are & What We Host",
  description: "TreeMC Host is run by founder Abdullah and Ekamjot Singh (CEO & CTO). Learn what we host: Minecraft and game servers, VPS, VDS, Windows RDP, bots and web hosting.",
  path: "/about",
});

const PEOPLE = [["Abdullah", "Founder and CEO"], ["Ekamjot Singh", "CEO and CTO"]];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "About", path: "/about" }])} />
      <PageIntro title="About TreeMC Host" text="We host Minecraft and game servers, bots, websites, VPS, VDS and Windows RDP in six countries." />
      <section className="section">
        <SectionHead title="Who runs it" />
        <dl className="grid gap-10 sm:grid-cols-2">
          {PEOPLE.map(([name, role]) => (
            <div key={name} className="border-t border-[var(--border-strong)] pt-5">
              <dt className="text-2xl font-semibold tracking-tight">{name}</dt>
              <dd className="mt-1 text-[var(--muted)]">{role}</dd>
            </div>
          ))}
        </dl>
        <p className="lead mt-12">
          Minecraft runs in India and Dubai. Cloud VPS runs in India, Germany, Singapore, the USA and Canada. The <Link href="/locations" className="link">locations page</Link> shows what you can order in each country.
        </p>
      </section>
      <CreatorsSection />
      <BuyWithConfidence />
      <CtaBanner title="Have a question for us?" href="/contact" action="Contact us" />
    </>
  );
}
