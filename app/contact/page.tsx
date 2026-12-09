import catalog from "../../src/data/catalog.json";
import JsonLd from "../../src/components/JsonLd";
import PageIntro from "../../src/components/PageIntro";
import { pageMeta, breadcrumbLd, SITE_URL } from "../../src/lib/seo";

export const metadata = pageMeta({
  title: "Contact TreeMC Host – Support Tickets, Discord & Email",
  description: "Contact TreeMC Host: open a support ticket, chat on Discord or email support@treemchost.pro. Find the right channel for billing and technical questions.",
  path: "/contact",
});

const CHANNELS = [
  { title: "Support ticket", text: "Best for billing questions and problems with a service. Include your service name and, for payments, the invoice number.", href: `${catalog.billingUrl}/tickets/create`, label: "Open a ticket" },
  { title: "Discord", text: "Ask the team and the community, get quick help and hear about changes.", href: catalog.discordUrl, label: "Join Discord" },
  { title: "Email", text: "For anything that does not fit a ticket.", href: `mailto:${catalog.email}`, label: catalog.email },
];

export default function ContactPage() {
  return (
    <div>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Contact", path: "/contact" }]),
          { "@context": "https://schema.org", "@type": "ContactPage", url: `${SITE_URL}/contact`, name: "Contact TreeMC Host", about: { "@id": `${SITE_URL}/#organization` } },
        ]}
      />
      <PageIntro kicker="Contact" title={<>Talk to <span className="serif-it font-normal">TreeMC Host</span></>} text="Choose the channel that fits your question. We read every message." />
      <div className="mx-auto grid max-w-4xl gap-5 px-4 pt-10 sm:grid-cols-3 sm:px-6">
        {CHANNELS.map((c) => (
          <div key={c.title} className="card-clean flex flex-col rounded-3xl p-6">
            <h2 className="text-lg">{c.title}</h2>
            <p className="mt-2 flex-1 text-sm text-[var(--muted)]">{c.text}</p>
            <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="btn-lime mt-5 block rounded-xl py-2.5 text-center text-xs font-bold">{c.label}</a>
          </div>
        ))}
      </div>
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-12 text-base leading-relaxed text-[var(--muted)] sm:px-6"><div className="max-w-3xl space-y-4">
        <h2 className="text-xl font-extrabold text-[var(--ink)]">Who runs TreeMC Host</h2>
        <p>TreeMC Host was founded by Abdullah (Founder &amp; CEO) and Ekamjot Singh (CEO &amp; CTO). We host Minecraft and game servers, bots, websites, VPS, VDS and Windows RDP. Read more on the <a href="/about" className="font-bold hover:underline">About page</a>.</p>
        <p>Before you contact us, the <a href="/support" className="font-bold hover:underline">help center</a> and <a href="/guides" className="font-bold hover:underline">guides</a> answer many common questions. Our <a href="/terms" className="font-bold hover:underline">Terms of Service</a>, <a href="/privacy" className="font-bold hover:underline">Privacy Policy</a>, <a href="/refund-policy" className="font-bold hover:underline">Refund Policy</a> and <a href="/sla" className="font-bold hover:underline">SLA</a> explain how the service works.</p>
      </div></div>
    </div>
  );
}
