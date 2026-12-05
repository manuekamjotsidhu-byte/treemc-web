import React from "react";
import PageIntro from "../../src/components/PageIntro";
import HelpCenter from "../../src/components/HelpCenter";

export const metadata = { title: "Support & Help Center | TreeMC", description: "Get help from TreeMC: tickets, Discord, email, answers to common questions and guides." };

export default function SupportPage() {
  return (
    <div>
      <PageIntro kicker="Help center" title={<>How can we <span className="serif-it font-normal">help?</span></>} text="Search common questions, read a guide or contact the team." />
      <HelpCenter />
    </div>
  );
}
