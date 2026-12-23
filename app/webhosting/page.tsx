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
  { q: "How do I manage my site?", a: "In the same panel as our game servers. You get a file manager, SFTP, databases, backups and a console." },
  { q: "Can I run WordPress?", a: "Yes. Choose PHP with Nginx at checkout and create a database in the panel." },
  { q: "Where are the sites hosted?", a: "In the USA." },
];

export default function WebHostingPage() {
  return (
    <>
      <PageIntro title="Web hosting" text={<>PHP, Node.js and static sites on NVMe storage, from <Price inr={STARTING.web} /> a month.</>} />
      <section className="section">
        <PlanPicker plans={catalog.webPlans} />
      </section>
      <Features
        title="What you can run"
        items={[
          ["PHP with Nginx", "WordPress, Laravel and your own PHP apps."],
          ["Node.js and Next.js", "Full-stack apps, server rendering and APIs."],
          ["Static sites", "HTML, Vite and React builds served by Nginx."],
        ]}
      />
      <Faq items={FAQ} />
      <CtaBanner />
    </>
  );
}
