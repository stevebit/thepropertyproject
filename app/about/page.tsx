import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "About",
  description: "The Property Project is a Perth agency that cares about the little things.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About"
        title="The little things"
        lede="A Perth agency built around genuine care, meaningful relationships, and the little things."
      />
      <div className="page-body">
        <div className="wrap prose">
          <p>
            The promise is simple. Small acts of care change how a sale, a lease, or a tenancy feels. We pay
            attention to the details other people skip, and we stay in the relationship after the first
            conversation.
          </p>
          <p>
            We work with buyers, sellers, landlords, and tenants across Perth and the surrounding suburbs.
          </p>
          <p>
            <Link href="/about/why-choose">Why choose us</Link>
          </p>
        </div>
      </div>
    </>
  );
}
