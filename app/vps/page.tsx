import { pageMeta, breadcrumbLd } from "../../src/lib/seo";
import JsonLd from "../../src/components/JsonLd";
import catalog from "../../src/data/catalog.json";
import { productLd } from "../../src/lib/seo";
import { ServicePageExtras } from "../../src/components/ServicePageExtras";
import React from "react";
import Link from "next/link";
import VpsExplorer from "../../src/components/VpsExplorer";
import { ComparisonMatrix, CtaBanner, FaqSection, InfrastructureGrid, OsAndPanelShowcase } from "../../src/components/ServiceDetails";
import ServiceHeroBanner from "../../src/components/ServiceHeroBanner";

export const metadata = pageMeta({
  title: "VPS Hosting India – Cloud KVM VPS from ₹359/month",
  description: "KVM cloud VPS in India (Noida/Delhi), Germany, Singapore, USA and Canada on Intel Xeon, AMD EPYC and Ryzen. NVMe storage, full root access, from ₹359/month.",
  path: "/vps",
});

const VPS_FAQ = [
  { q: "What virtualization does TreeMC Cloud VPS use?", a: "All Cloud VPS plans run on true KVM hardware virtualization with dedicated RAM, isolated kernel access, and full root SSH + VNC console." },
  { q: "Which CPU models are available?", a: "Depending on region, we offer Intel Xeon Standard in India (E5 v4, Gold 6154 and Platinum), Intel Xeon Gold 6150 in Germany, AMD EPYC Milan, and high-frequency AMD Ryzen 9 (5900X / 9950X)." },
  { q: "Which operating systems can I install?", a: "Ubuntu 24.04/22.04 LTS, Debian 12, AlmaLinux 9, Rocky Linux 9, and custom ISO images upon request." },
  { q: "Is DDoS protection included on all 5 countries?", a: "Yes. Always-on L4/L7 DDoS mitigation is included on India, Germany, Singapore, USA, and Canada VPS nodes." },
];

export default function VpsPage() {
  return (
    <div>
      <JsonLd data={[breadcrumbLd([{ name: "VPS Hosting", path: "/vps" }]), productLd({ name: "Cloud KVM VPS", description: "KVM cloud VPS in India, Germany, Singapore, USA and Canada with NVMe storage and full root access.", path: "/vps", prices: catalog.vpsPlans.map((p) => p.expectedSellingPrice), image: "/images/vps.webp" })]} />
      <ServiceHeroBanner
        badge="KVM Cloud VPS · 5 Countries · Gen4 NVMe"
        title={<>Cloud VPS hosting <span className="serif-it font-normal">worldwide</span></>}
        subtitle="Choose your region below to view available processor families, real-time currency pricing, and full root KVM access."
        image="/images/vps.webp"
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <VpsExplorer />
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-4 text-center text-sm text-[var(--muted)] sm:px-6">
        Looking at one processor family? See <Link href="/vps/amd-epyc" className="font-bold hover:underline">AMD EPYC VPS</Link> or <Link href="/vps/intel-xeon" className="font-bold hover:underline">Intel Xeon VPS</Link>, or read <Link href="/blog/how-to-choose-vps-location-and-cpu" className="font-bold hover:underline">how to choose a region and CPU</Link>.
      </div>
      <InfrastructureGrid variant="vps" />
      <OsAndPanelShowcase />
      <ServicePageExtras variant="vps" />
      <ComparisonMatrix />
      <FaqSection items={VPS_FAQ} title="Cloud VPS FAQ" />
      <CtaBanner />
    </div>
  );
}
