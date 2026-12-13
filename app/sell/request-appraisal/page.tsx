import type { Metadata } from "next";
import { AppraisalForm } from "@/components/AppraisalForm";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Sales appraisal",
  description: "Request a sales appraisal from The Property Project.",
};

export default function SalesAppraisalPage() {
  return (
    <>
      <PageHero
        kicker="Sell"
        title="Request a sales appraisal"
        lede="Tell us about the home. We will call you back."
      />
      <div className="page-body">
        <div className="wrap" style={{ maxWidth: "40rem" }}>
          <AppraisalForm kind="sale" />
        </div>
      </div>
    </>
  );
}
