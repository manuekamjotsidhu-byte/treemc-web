import React from "react";
import Link from "next/link";
import PageIntro from "../../src/components/PageIntro";
import CreatorsSection from "../../src/components/CreatorsSection";
import { WhyTreeMC } from "../../src/components/HomeExtras";

import { pageMeta, breadcrumbLd } from "../../src/lib/seo";
import JsonLd from "../../src/components/JsonLd";

export const metadata = pageMeta({
  title: "About TreeMC Host – Who We Are & What We Host",
  description: "TreeMC Host is run by founder Abdullah and Ekamjot Singh (CEO & CTO). We host Minecraft and game servers, VPS, VDS, Windows RDP, bots and websites.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div>
      <JsonLd data={breadcrumbLd([{ name: "About", path: "/about" }])} />
      <PageIntro kicker="About us" title={<>Meet <span className="serif-it font-normal">TreeMC</span></>} text="TreeMC Host provides Minecraft and game hosting, bots, web hosting, VPS, VDS and Windows RDP." />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="kicker">Leadership</p>
          <h2 className="mt-3 text-3xl sm:text-4xl">The people running TreeMC</h2>
        </div>
        <dl className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {[["Abdullah", "Founder & CEO"], ["Ekamjot Singh", "CEO & CTO"]].map(([name, role]) => (
            <div key={name} className="flex items-baseline justify-between gap-4 py-5">
              <dt className="text-lg font-bold">{name}</dt>
              <dd className="text-sm font-semibold uppercase tracking-wide text-[var(--muted)]">{role}</dd>
            </div>
          ))}
        </dl>
      </section>
      <WhyTreeMC />
      <CreatorsSection />
      <div className="mx-auto max-w-6xl space-y-4 px-4 pb-12 text-base leading-relaxed text-[var(--muted)] sm:px-6">
        <h2 className="text-2xl text-[var(--ink)] sm:text-3xl">What we host and where</h2>
        <p>
          Minecraft hosting runs in <Link href="/locations" className="font-bold hover:underline">India (Noida / Delhi) and Dubai</Link>. Cloud VPS is available in India, Germany, Singapore, the USA and Canada on{" "}
          <Link href="/vps/intel-xeon" className="font-bold hover:underline">Intel Xeon</Link> and <Link href="/vps/amd-epyc" className="font-bold hover:underline">AMD EPYC</Link> processors. We also offer{" "}
          <Link href="/rdp-hosting" className="font-bold hover:underline">Windows RDP</Link>, <Link href="/bot-hosting" className="font-bold hover:underline">bot hosting</Link>, <Link href="/webhosting" className="font-bold hover:underline">web hosting</Link>,{" "}
          <Link href="/vds-hosting" className="font-bold hover:underline">VDS</Link> and <Link href="/game-hosting" className="font-bold hover:underline">game servers</Link>.
        </p>
        <p>
          How we run the service is written down in our <Link href="/terms" className="font-bold hover:underline">Terms</Link>, <Link href="/sla" className="font-bold hover:underline">SLA</Link>, <Link href="/refund-policy" className="font-bold hover:underline">Refund Policy</Link> and <Link href="/privacy" className="font-bold hover:underline">Privacy Policy</Link>.
        </p>
      </div>
      <p className="mx-auto max-w-6xl px-4 pb-16 sm:px-6"><Link href="/contact" className="btn-lime inline-flex rounded-md px-6 py-3 text-sm font-bold uppercase tracking-wide">Contact us</Link></p>
    </div>
  );
}
