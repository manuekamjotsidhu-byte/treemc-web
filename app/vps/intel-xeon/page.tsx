import VpsFamilyPage from "../../../src/components/VpsFamilyPage";
import { pageMeta } from "../../../src/lib/seo";

export const metadata = pageMeta({
  title: "Intel Xeon VPS Hosting – India (Noida) & Germany from ₹359",
  description: "Intel Xeon KVM VPS in Noida, India (Xeon Standard) and Germany (Xeon Gold): steady performance for web backends and small services, with root access.",
  path: "/vps/intel-xeon",
});

export default function Page() {
  return (
    <VpsFamilyPage
      kicker="Intel Xeon VPS"
      title={<>Intel Xeon <span className="serif-it font-normal">VPS hosting</span></>}
      lead="KVM cloud VPS on Intel Xeon processors in Noida, India and Germany, with root access and NVMe storage."
      path="/vps/intel-xeon"
      crumb="Intel Xeon VPS"
      productName="Intel Xeon VPS"
      productText="KVM VPS on Intel Xeon Standard processors in Noida, India and Xeon Gold in Germany."
      match={(p) => p.processorFamily.includes("Xeon")}
      vds={{ title: "Intel Xeon VDS in India", match: (p) => p.family === "xeon-vds" }}
      sections={[
        { heading: "What Intel Xeon is good for", body: "Intel Xeon VPS plans suit steady, everyday workloads: web and application backends, small databases, internal tools, bots and several small services on one machine. They are also our lowest-priced VPS option." },
        { heading: "Xeon Standard (India) and Xeon Gold (Germany)", body: "In Noida, India, the Xeon Standard plans run on Intel Xeon E5-2673 v4, E5-2682 v4, E5-2696 v4, Gold 6154, Platinum 8168 and Platinum 8269CY processors, and you can pick the model at checkout. In Germany, the Xeon Gold plans run on Intel Xeon Gold 6150. The plan tables below list the exact specifications." },
        { heading: "What you get", body: "Each plan is a KVM virtual machine with root access, NVMe storage, ECC memory and an IPv4 address. Choose a Linux image such as Ubuntu or Debian, or order a Windows RDP plan if you need a Windows desktop." },
        { heading: "Xeon or EPYC?", body: "Xeon is a good low-cost start. If you run many containers or a larger database and want more cores, compare the AMD EPYC plans. If you need a fully dedicated CPU, look at the India VDS plans." },
      ]}
      faq={[
        { q: "Which processor will my India Xeon VPS get?", a: "Xeon Standard plans run on one of several Intel Xeon models (E5-2673 v4, E5-2682 v4, E5-2696 v4, Gold 6154, Platinum 8168 or Platinum 8269CY). Pick the model you want at checkout, or choose “No preference” and we pick one for you. Every model costs the same." },
        { q: "Is a Xeon VPS enough for a website or bot?", a: "Usually yes for small and medium sites, APIs and bots. Watch CPU and memory use in your first weeks and upgrade if they stay high." },
        { q: "Where are the Xeon plans hosted?", a: "Xeon Standard plans are in Noida, India and Xeon Gold plans are in Germany." },
      ]}
    />
  );
}
