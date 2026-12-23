import React from "react";
import catalog from "../../src/data/catalog.json";
import PageIntro from "../../src/components/PageIntro";
import PlanPicker from "../../src/components/PlanPicker";
import Features from "../../src/components/Features";
import Faq from "../../src/components/Faq";
import CtaBanner from "../../src/components/CtaBanner";
import Price from "../../src/components/Price";
import { STARTING } from "../../src/lib/starting";

const FAQ = [
  { q: "Which languages can I use?", a: "Node.js, Python, Java and Go, plus Lavalink for music bots. Choose the runtime when you order." },
  { q: "How do I upload my bot?", a: "Use the file manager in the panel, or SFTP for larger projects. Then set your start command and token, and press Start." },
  { q: "Where do the bots run?", a: "In the USA. Players and members never connect to your bot directly, so its distance from them does not matter." },
];

export default function BotHostingPage() {
  return (
    <>
      <PageIntro title="Discord bot hosting" text={<>Keep your bot online without leaving your PC on, from <Price inr={STARTING.bot} /> a month.</>} />
      <section className="section">
        <PlanPicker plans={catalog.botPlans} />
      </section>
      <Features
        items={[
          ["The runtime you use", "Node.js, Python, Java, Go and Lavalink."],
          ["A live console", "Read your logs and restart the bot from the browser."],
          ["Your files", "Edit in the panel or upload over SFTP. NVMe storage suits SQLite and JSON data."],
        ]}
      />
      <Faq items={FAQ} />
      <CtaBanner />
    </>
  );
}
