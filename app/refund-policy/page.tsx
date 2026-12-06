import React from "react";
import legal from "../../src/data/legal.json";
import LegalDocument from "../../src/components/LegalDocument";

import { pageMeta, breadcrumbLd } from "../../src/lib/seo";
import JsonLd from "../../src/components/JsonLd";

export const metadata = pageMeta({
  title: "Refund Policy – TreeMC Host",
  description: "TreeMC Host refund policy: the refund window, what is and is not refundable, how to request a refund and how refunds are paid.",
  path: "/refund-policy",
});
export default function RefundPolicyPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Refund Policy", path: "/refund-policy" }])} />
      <LegalDocument data={legal.refundPolicy as any} />
    </>
  );
}
