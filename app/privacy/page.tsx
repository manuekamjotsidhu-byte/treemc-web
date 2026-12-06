import React from "react";
import legal from "../../src/data/legal.json";
import LegalDocument from "../../src/components/LegalDocument";

import { pageMeta, breadcrumbLd } from "../../src/lib/seo";
import JsonLd from "../../src/components/JsonLd";

export const metadata = pageMeta({
  title: "Privacy Policy – TreeMC Host",
  description: "How TreeMC Host collects, uses, shares and protects your personal information, including payments, cookies, retention and your data rights.",
  path: "/privacy",
});
export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Privacy Policy", path: "/privacy" }])} />
      <LegalDocument data={legal.privacyPolicy as any} />
    </>
  );
}
