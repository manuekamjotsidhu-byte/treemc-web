import React from "react";
import legal from "../../src/data/legal.json";
import LegalDocument from "../../src/components/LegalDocument";

import { pageMeta, breadcrumbLd } from "../../src/lib/seo";
import JsonLd from "../../src/components/JsonLd";

export const metadata = pageMeta({
  title: "Acceptable Use Policy – TreeMC Host",
  description: "Rules for using TreeMC Host servers: prohibited content and activity, game, VPS and web hosting abuse, enforcement and customer responsibility.",
  path: "/aup",
});
export default function AupPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Acceptable Use Policy", path: "/aup" }])} />
      <LegalDocument data={legal.acceptableUsePolicy as any} />
    </>
  );
}
