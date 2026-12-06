import VpsFamilyPage from "../../../src/components/VpsFamilyPage";
import { pageMeta } from "../../../src/lib/seo";

export const metadata = pageMeta({
  title: "AMD EPYC VPS Hosting – India, Germany, Singapore, USA & Canada",
  description: "AMD EPYC KVM VPS in India, Germany, Singapore, USA and Canada: many-core performance for Docker, databases and web backends, with NVMe storage and root access.",
  path: "/vps/amd-epyc",
});

export default function Page() {
  return (
    <VpsFamilyPage
      kicker="AMD EPYC VPS"
      title={<>AMD EPYC <span className="serif-it font-normal">VPS hosting</span></>}
      lead="KVM cloud VPS on AMD EPYC processors in five countries, with root access and NVMe storage."
      path="/vps/amd-epyc"
      crumb="AMD EPYC VPS"
      productName="AMD EPYC VPS"
      productText="KVM VPS on AMD EPYC processors in India, Germany, Singapore, the USA and Canada."
      match={(p) => p.processorFamily.includes("EPYC")}
      vds={{ title: "AMD EPYC VDS in India", match: (p) => p.family === "epyc-vds" }}
      sections={[
        { heading: "What EPYC is good for", body: "AMD EPYC processors have many cores and a large cache, which suits work that runs in parallel: Docker hosts with several containers, databases, CI runners, application servers and busy web backends. If your workload depends on the speed of a single core instead, compare the Ryzen 9 plans on the VPS page." },
        { heading: "EPYC Premium and EPYC Milan", body: "We offer two EPYC lines. EPYC Premium runs in India and Canada; the India plans use EPYC 7F72 (3.20 GHz, Delhi) and EPYC 7K62 (2.60 GHz, Mumbai / Noida) processors. EPYC Milan runs in Germany, Singapore and the USA. Each plan table below lists the exact processors and locations." },
        { heading: "What you get", body: "Every plan is a KVM virtual machine with root access, NVMe storage, ECC memory and an IPv4 address. Operating systems include Ubuntu, Debian, AlmaLinux and Rocky Linux; ask us on Discord if you need a custom image. Resources are listed per plan: vCores, RAM, storage and port speed." },
        { heading: "Choosing a location", body: "Pick the region closest to your users. India (Noida / Delhi / Mumbai) is best for Indian traffic, Singapore for Southeast Asia, Germany for Europe, and the USA or Canada for North America." },
      ]}
      faq={[
        { q: "Is EPYC better than Intel Xeon for my VPS?", a: "It depends on the workload. EPYC's many cores help parallel work such as containers and databases. A single-threaded task cares more about clock speed and per-core performance. Read the Intel Xeon VPS page and the CPU choosing guide, then pick by workload and location." },
        { q: "Can I get dedicated vCores?", a: "Yes. The India VDS plans use dedicated vCores on AMD EPYC (and Intel Xeon). They cost more than VPS plans." },
        { q: "Which operating systems can I install?", a: "Common Linux distributions such as Ubuntu, Debian, AlmaLinux and Rocky Linux are available. For Windows, see the Windows RDP plans." },
      ]}
    />
  );
}
