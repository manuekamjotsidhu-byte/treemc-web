import React from "react";
import Link from "next/link";
import PageIntro from "../../src/components/PageIntro";
import CreatorsSection from "../../src/components/CreatorsSection";
import { WhyTreeMC } from "../../src/components/HomeExtras";

export const metadata = { title: "About | TreeMC", description: "Who runs TreeMC Host and what we offer." };

export default function AboutPage() {
  return (
    <div>
      <PageIntro kicker="About us" title={<>Meet <span className="serif-it font-normal">TreeMC</span></>} text="TreeMC Host provides Minecraft and game hosting, bots, web hosting, VPS, VDS and Windows RDP." />
      <div className="mx-auto grid max-w-3xl gap-4 px-4 pt-10 sm:grid-cols-2 sm:px-6">
        {[["Abdullah", "Founder & CEO"], ["Ekamjot Singh", "CEO & CTO"]].map(([name, role]) => (
          <div key={name} className="card-clean rounded-3xl p-6 text-center">
            <div className="btn-lime mx-auto flex h-16 w-16 items-center justify-center rounded-full text-2xl font-extrabold">{name[0]}</div>
            <h2 className="mt-3 text-lg font-bold">{name}</h2>
            <p className="text-sm text-[var(--muted)]">{role}</p>
          </div>
        ))}
      </div>
      <WhyTreeMC />
      <CreatorsSection />
      <p className="pb-16 text-center text-sm"><Link href="/support" className="font-bold hover:underline">Talk to us →</Link></p>
    </div>
  );
}
