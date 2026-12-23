import React from "react";
import Link from "next/link";
import catalog from "../../src/data/catalog.json";
import { orderUrl } from "../../src/lib/order";
import PageIntro from "../../src/components/PageIntro";
import PlanCard from "../../src/components/PlanCard";
import Features from "../../src/components/Features";
import Faq from "../../src/components/Faq";
import CtaBanner from "../../src/components/CtaBanner";
import Price from "../../src/components/Price";
import { STARTING } from "../../src/lib/starting";

const FAQ = [
  { q: "Which Windows versions can I choose?", a: "Windows Server 2025, 2022 and 2019, Windows 11 and Windows 10." },
  { q: "How do I connect?", a: <>Use Remote Desktop Connection on Windows, or Microsoft&apos;s remote desktop app on other devices. The <Link href="/guides/connect-to-windows-rdp" className="link">connection guide</Link> shows each step.</> },
  { q: "Which processors do you use?", a: "Intel Xeon E5-2673 v4, E5-2682 v4, Platinum 8168 or Platinum 8269CY, depending on the node." },
  { q: "Can I upgrade later?", a: "Yes. Open a ticket or ask on Discord and we will move you to a larger plan." },
];

export default function RdpPage() {
  return (
    <>
      <PageIntro title="Windows RDP hosting" text={<>A Windows desktop in India that stays on, with full admin access, from <Price inr={STARTING.rdp} /> a month.</>} />
      <section className="section">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {catalog.rdpPlans.map((p) => (
            <PlanCard key={p.id} name={p.name} price={p.price} href={orderUrl(p)} specs={[["cpu", "CPU", `${p.vCores} vCores`], ["ram", "Memory", p.ram], ["storage", "Storage", p.storage], ["network", "Network", p.bandwidth]]} />
          ))}
        </div>
      </section>
      <Features
        items={[
          ["Full administrator access", "Install the Windows software you need, including MetaTrader 4 and 5."],
          ["Your own IPv4 address", "Each server has an address in India and a 1 Gbps port."],
          ["Always on", "Your programs keep running when you close the remote desktop window or turn off your PC."],
        ]}
      />
      <Faq items={FAQ} />
      <CtaBanner />
    </>
  );
}
