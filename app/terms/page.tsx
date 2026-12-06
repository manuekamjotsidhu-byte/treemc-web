import React from "react";
import legal from "../../src/data/legal.json";
import LegalDocument from "../../src/components/LegalDocument";

import { pageMeta, breadcrumbLd } from "../../src/lib/seo";
import JsonLd from "../../src/components/JsonLd";

export const metadata = pageMeta({
  title: "Terms of Service – TreeMC Host",
  description: "The terms for ordering and using TreeMC Host services: billing, fair use, prohibited activities, backups, suspension and limitation of liability.",
  path: "/terms",
});
export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Terms of Service", path: "/terms" }])} />
      <LegalDocument data={legal.termsOfService as any} />
    </>
  );
}
