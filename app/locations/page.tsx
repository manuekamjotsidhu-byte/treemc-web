import React from "react";
import PageIntro from "../../src/components/PageIntro";
import LocationsMapSection from "../../src/components/LocationsMapSection";
import CtaBanner from "../../src/components/CtaBanner";
import { pageMeta, breadcrumbLd } from "../../src/lib/seo";
import JsonLd from "../../src/components/JsonLd";

export const metadata = pageMeta({
  title: "Server Locations – India, Dubai, Germany, Singapore, USA, Canada",
  description: "Where TreeMC Host servers run: India, Dubai, Germany, Singapore, USA and Canada. See which services are available in each country.",
  path: "/locations",
});

export default function LocationsPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Locations", path: "/locations" }])} />
      <PageIntro title="Server locations" text="Six countries. Choose the one closest to your players or visitors." />
      <LocationsMapSection />
      <CtaBanner />
    </>
  );
}
