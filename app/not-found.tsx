import React from "react";
import Link from "next/link";
import PageIntro from "../src/components/PageIntro";

const LINKS: [string, string][] = [["/minecraft-hosting", "Minecraft hosting"], ["/vps", "Cloud VPS"], ["/guides", "Guides"], ["/support", "Support"]];

// A real 404 (status 404, kept out of search). No automatic redirect: sending missing pages to the
// homepage looks like a "soft 404" to search engines and hides broken links from visitors.
export default function NotFound() {
  return (
    <PageIntro title="Page not found" text="This page does not exist or has moved. The address may be mistyped, or try one of these.">
      <Link href="/" className="btn btn-primary">Go to the homepage</Link>
      <ul className="mt-6 flex flex-wrap gap-x-8">
        {LINKS.map(([href, label]) => (
          <li key={href}><Link href={href} className="link inline-flex min-h-[44px] items-center">{label}</Link></li>
        ))}
      </ul>
    </PageIntro>
  );
}
