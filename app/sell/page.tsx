import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Sell",
  description: "How The Property Project approaches a sale in Perth.",
};

export default function SellPage() {
  return (
    <>
      <PageHero
        kicker="Sell"
        title="A sale with care for the result"
        lede="Our role is a premium price. The work is enquiry, engagement, and competition, with care for the details."
      />
      <div className="page-body">
        <div className="wrap prose">
          <ul className="plain-list">
            <li>The best chance of the best price is in the first 30 days.</li>
            <li>We build enquiry, then engagement, then competition.</li>
            <li>We want to know where the buyers come from.</li>
            <li>We sweat the details that change how a home is received.</li>
          </ul>
          <p>
            <Link className="btn btn-primary" href="/sell/request-appraisal">
              Request a sales appraisal
            </Link>
          </p>
          <p>
            <Link href="/sell/recently-sold">See recently sold homes</Link>
          </p>
        </div>
      </div>
    </>
  );
}
