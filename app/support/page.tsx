import React from "react";
import Link from "next/link";
import PageIntro from "../../src/components/PageIntro";
import SectionHead from "../../src/components/SectionHead";
import HelpCenter from "../../src/components/HelpCenter";
import ContactChannels from "../../src/components/ContactChannels";
import { pageMeta, breadcrumbLd } from "../../src/lib/seo";
import JsonLd from "../../src/components/JsonLd";

export const metadata = pageMeta({
  title: "Support & Help Center – Tickets, Discord & Guides | TreeMC Host",
  description: "Get help from TreeMC Host: open a ticket, join our Discord, email support@treemchost.pro or read step-by-step guides for your server.",
  path: "/support",
});

export default function SupportPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Support", path: "/support" }])} />
      <PageIntro title="Support" text={<>Search common questions, read a <Link href="/guides" className="link">guide</Link>, or contact the team.</>} />
      <section className="section">
        <SectionHead title="Common questions" />
        <HelpCenter />
      </section>
      <section className="border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="section">
          <SectionHead title="Contact the team" />
          <ContactChannels />
        </div>
      </section>
    </>
  );
}
