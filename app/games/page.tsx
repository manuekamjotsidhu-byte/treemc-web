import React from "react";
import PageIntro from "../../src/components/PageIntro";
import CtaBanner from "../../src/components/CtaBanner";
import SoftwareLibrary from "../../src/components/SoftwareLibrary";
import { pageMeta, breadcrumbLd } from "../../src/lib/seo";
import JsonLd from "../../src/components/JsonLd";

export const metadata = pageMeta({
  title: "Games & Software You Can Host – Minecraft, Rust, Bots & Web",
  description: "Minecraft server software, game servers, bot runtimes and web stacks you can host on TreeMC Host, each with a setup guide.",
  path: "/games",
});

export default function GamesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Games & Software", path: "/games" }])} />
      <PageIntro title="Games and software" text="Everything you can choose when you order a game, bot or web plan, each with a setup guide." />
      <SoftwareLibrary />
      <CtaBanner />
    </>
  );
}
