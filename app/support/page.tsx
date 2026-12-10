import React from "react";
import PageIntro from "../../src/components/PageIntro";
import HelpCenter from "../../src/components/HelpCenter";

import { pageMeta, breadcrumbLd } from "../../src/lib/seo";
import JsonLd from "../../src/components/JsonLd";

export const metadata = pageMeta({
  title: "Support & Help Center – Tickets, Discord & Guides | TreeMC Host",
  description: "Get help from TreeMC Host: open a ticket, join our Discord, email support@treemchost.pro or read step-by-step guides for your server.",
  path: "/support",
});

export default function SupportPage() {
  return (
    <div>
      <JsonLd data={breadcrumbLd([{ name: "Support", path: "/support" }])} />
      <PageIntro kicker="Help center" title={<>How can we <span className="serif-it font-normal">help?</span></>} text="Search common questions, read a guide or contact the team." />
      <HelpCenter />
    </div>
  );
}
