import React from "react";
import Link from "next/link";
import catalog from "../../src/data/catalog.json";
import JsonLd from "../../src/components/JsonLd";
import PageIntro from "../../src/components/PageIntro";
import VpsExplorer, { VpsConfigurator } from "../../src/components/VpsExplorer";
import Features from "../../src/components/Features";
import Faq from "../../src/components/Faq";
import CtaBanner from "../../src/components/CtaBanner";
import Price from "../../src/components/Price";
import { STARTING } from "../../src/lib/starting";
import { pageMeta, breadcrumbLd, productLd } from "../../src/lib/seo";

export const metadata = pageMeta({
  title: "VPS Hosting India – Cloud KVM VPS from ₹359/month",
  description: "KVM cloud VPS in India, Germany, Singapore, USA and Canada on Intel Xeon, AMD EPYC and Ryzen. NVMe storage, full root access, from ₹359/month.",
  path: "/vps",
});

const FAQ = [
  { q: "What virtualization do you use?", a: "KVM. Each server has its own kernel, its own memory, root access over SSH and a VNC console." },
  { q: "Which processors are available?", a: "It depends on the country: Intel Xeon Standard and Gold, AMD EPYC Premium and Milan, and AMD Ryzen 9. Pick a country above to see what it offers." },
  { q: "Which operating systems can I install?", a: "Ubuntu 24.04 and 22.04, Debian 12, AlmaLinux 9 and Rocky Linux 9. Ask us if you need a custom image. For Windows, see the Windows RDP plans." },
  { q: "Is DDoS protection included in every country?", a: "Yes, in India, Germany, Singapore, the USA and Canada." },
];

export default function VpsPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "VPS Hosting", path: "/vps" }]), productLd({ name: "Cloud KVM VPS", description: "KVM cloud VPS in India, Germany, Singapore, USA and Canada with NVMe storage and full root access.", path: "/vps", prices: catalog.vpsPlans.map((p) => p.expectedSellingPrice), image: "/images/vps.webp" })]} />
      <PageIntro title="Cloud VPS hosting" text={<>Your own Linux server in five countries, with full root access, from <Price inr={STARTING.vps} /> a month.</>} />
      <section className="section">
        <VpsExplorer />
        <p className="mt-8 text-[var(--muted)]">
          Want one processor family? See <Link href="/vps/amd-epyc" className="link">AMD EPYC VPS</Link> or <Link href="/vps/intel-xeon" className="link">Intel Xeon VPS</Link>, or read <Link href="/blog/how-to-choose-vps-location-and-cpu" className="link">how to choose a country and CPU</Link>.
        </p>
      </section>
      <div className="border-t border-[var(--border)]">
        <section className="section">
          <VpsConfigurator />
        </section>
      </div>
      <Features
        items={[
          ["Root access", "Log in over SSH, or use the VNC console if you lock yourself out."],
          ["NVMe storage", "Fast disks for containers, databases and builds."],
          ["IPv4 included", "Each server has its own IPv4 address. Port speed is shown on every plan."],
        ]}
      />
      <Faq items={FAQ} />
      <CtaBanner />
    </>
  );
}
