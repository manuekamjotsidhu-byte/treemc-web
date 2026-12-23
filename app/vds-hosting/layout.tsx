import catalog from "../../src/data/catalog.json";
import JsonLd from "../../src/components/JsonLd";
import { pageMeta, breadcrumbLd, productLd } from "../../src/lib/seo";

export const metadata = pageMeta({
  title: "India VDS Hosting – Dedicated Intel Xeon & AMD EPYC VDS",
  description: "India VDS hosting with dedicated vCores on Intel Xeon or AMD EPYC in Noida / Delhi and 1 Gbps premium bandwidth. Plans from ₹1,699 per month.",
  path: "/vds-hosting",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "VDS Hosting", path: "/vds-hosting" }]), productLd({ name: "India VDS hosting", description: "Virtual dedicated servers in India (Noida / Delhi) on Intel Xeon and AMD EPYC with dedicated vCores and 1 Gbps premium bandwidth.", path: "/vds-hosting", prices: catalog.vdsPlans.map((p) => p.price), image: "/images/vps.webp" }), ]} />
      {children}
    </>
  );
}
