import React from "react";
import PageIntro from "../../src/components/PageIntro";
import PricingTabs from "../../src/components/PricingTabs";
import Faq from "../../src/components/Faq";
import CtaBanner from "../../src/components/CtaBanner";
import Link from "next/link";
import catalog from "../../src/data/catalog.json";

const FAQ = [
  { q: "How can I pay?", a: "Pay in rupees by UPI or FamPay. For other ways to pay, choose the Discord option on your invoice and our team will help you." },
  { q: "Why does the price change when I switch currency?", a: "Plans are priced in rupees. Other currencies are converted at the current exchange rate, so they are a guide to what you will pay." },
  { q: "Can I get a refund?", a: <>Sometimes. The <Link href="/refund-policy" className="link">refund policy</Link> lists what qualifies and how long you have to ask.</> },
];

export default function PricingPage() {
  return (
    <>
      <PageIntro title="Pricing" text="Every plan we sell, with its monthly price. You can switch currency in the site menu." />
      <section className="section">
        <PricingTabs />
      </section>
      <div className="border-t border-[var(--border)]"><Faq items={FAQ} /></div>
      <CtaBanner title="Need something larger?" href={catalog.discordUrl} action="Ask on Discord" />
    </>
  );
}
