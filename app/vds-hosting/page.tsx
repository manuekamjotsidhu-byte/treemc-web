import React from "react";
import Link from "next/link";
import PageIntro from "../../src/components/PageIntro";
import VdsPlans from "../../src/components/VdsPlans";
import Features from "../../src/components/Features";
import Faq from "../../src/components/Faq";
import CtaBanner from "../../src/components/CtaBanner";
import Price from "../../src/components/Price";
import { STARTING } from "../../src/lib/starting";

const FAQ = [
  { q: "What is the difference between a VPS and a VDS?", a: <>A VPS shares processor cores with other customers. A VDS keeps its cores for you alone, so it costs more. For most websites and bots, a <Link href="/vps" className="link">Cloud VPS</Link> is enough.</> },
  { q: "Which operating systems can I install?", a: "Common Linux distributions such as Ubuntu, Debian, AlmaLinux and Rocky Linux. For Windows, see the Windows RDP plans." },
  { q: "Where do VDS plans run?", a: "In India." },
];

export default function VdsHostingPage() {
  return (
    <>
      <PageIntro title="India VDS hosting" text={<>Virtual servers with processor cores that only you use, from <Price inr={STARTING.vds} /> a month.</>} />
      <section className="section">
        <VdsPlans />
      </section>
      <Features
        items={[
          ["Dedicated vCores", "The cores in your plan are not shared with other customers."],
          ["ECC memory and NVMe", "Memory that corrects errors, with NVMe storage for databases and game servers."],
          ["Full root access", "Run Docker, set your own firewall rules and install the Linux distribution you prefer."],
        ]}
      />
      <Faq items={FAQ} />
      <CtaBanner />
    </>
  );
}
