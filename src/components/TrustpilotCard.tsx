import React from "react";
import { ArrowUpRight } from "lucide-react";

const TRUSTPILOT_URL = "https://www.trustpilot.com/review/treemchost.pro";

/** Links to the real reviews. We do not copy or summarise them here. */
export default function TrustpilotCard() {
  return (
    <section>
      <div className="section flex flex-wrap items-center justify-between gap-8">
        <div>
          <h2 className="h2">Read what customers say</h2>
          <p className="lead mt-3">Our reviews are on Trustpilot, where we cannot edit them. You can leave your own there too.</p>
        </div>
        <a href={TRUSTPILOT_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          TreeMC on Trustpilot <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
