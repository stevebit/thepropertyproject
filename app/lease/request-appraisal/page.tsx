import type { Metadata } from "next";
import { AppraisalForm } from "@/components/AppraisalForm";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Rental appraisal",
  description: "Request a rental appraisal from The Property Project.",
};

export default function LeaseAppraisalPage() {
  return (
    <>
      <PageHero
        kicker="Lease"
        title="Request a rental appraisal"
        lede="Tell us about the home. We will call you back."
      />
      <div className="page-body">
        <div className="wrap" style={{ maxWidth: "40rem" }}>
          <AppraisalForm kind="lease" />
        </div>
      </div>
    </>
  );
}
