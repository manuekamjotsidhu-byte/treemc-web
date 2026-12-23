import React from "react";
import Link from "next/link";
import JsonLd from "../../src/components/JsonLd";
import PageIntro from "../../src/components/PageIntro";
import ContactChannels from "../../src/components/ContactChannels";
import { pageMeta, breadcrumbLd, SITE_URL } from "../../src/lib/seo";

export const metadata = pageMeta({
  title: "Contact TreeMC Host – Support Tickets, Discord & Email",
  description: "Contact TreeMC Host: open a support ticket, chat on Discord or email support@treemchost.pro. Find the right channel for billing and technical questions.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Contact", path: "/contact" }]),
          { "@context": "https://schema.org", "@type": "ContactPage", url: `${SITE_URL}/contact`, name: "Contact TreeMC Host", about: { "@id": `${SITE_URL}/#organization` } },
        ]}
      />
      <PageIntro title="Contact us" text="Choose the channel that fits your question. We read every message." />
      <section className="section">
        <h2 className="sr-only">Ways to contact us</h2>
        <ContactChannels />
        <p className="lead mt-12">
          Many questions are already answered on the <Link href="/support" className="link">support page</Link> and in the <Link href="/guides" className="link">guides</Link>. To see who you are dealing with, read <Link href="/about" className="link">about us</Link>.
        </p>
      </section>
    </>
  );
}
