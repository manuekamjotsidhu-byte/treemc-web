import React from "react";
import legal from "../../src/data/legal.json";
import LegalDocument from "../../src/components/LegalDocument";

import { pageMeta, breadcrumbLd } from "../../src/lib/seo";
import JsonLd from "../../src/components/JsonLd";

export const metadata = pageMeta({
  title: "Uptime SLA Policy – TreeMC Host",
  description: "TreeMC Host service level agreement: the uptime guarantee, how to claim, which incidents qualify and the limits that apply.",
  path: "/sla",
});
export default function SlaPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Uptime SLA", path: "/sla" }])} />
      <LegalDocument data={legal.slaPolicy as any} />
    </>
  );
}
