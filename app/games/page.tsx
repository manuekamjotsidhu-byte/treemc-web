import React from "react";
import PageIntro from "../../src/components/PageIntro";
import { CtaBanner } from "../../src/components/ServiceDetails";
import SoftwareLibrary from "../../src/components/SoftwareLibrary";
import PopularPlans from "../../src/components/PopularPlans";

import { pageMeta, breadcrumbLd } from "../../src/lib/seo";
import JsonLd from "../../src/components/JsonLd";

export const metadata = pageMeta({
  title: "Games & Software You Can Host – Minecraft, Rust, Bots & Web",
  description: "Minecraft server software, game servers, bot runtimes and web stacks you can host on TreeMC Host, each with a setup guide.",
  path: "/games",
});

export default function GamesPage() {
  return (
    <div>
      <JsonLd data={breadcrumbLd([{ name: "Games & Software", path: "/games" }])} />
      <PageIntro kicker="Library" title={<>Games &amp; <span className="serif-it font-normal">software</span></>} text="Everything you can choose when ordering a game, bot or web plan." />
      <SoftwareLibrary heading={false} />
      <PopularPlans />
      <CtaBanner />
    </div>
  );
}
