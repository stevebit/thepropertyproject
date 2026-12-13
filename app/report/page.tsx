import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ReportForm } from "@/components/ReportForm";

export const metadata: Metadata = {
  title: "Property report",
  description: "The complimentary address report connects in a later release.",
};

export default function ReportPage() {
  return (
    <>
      <PageHero
        kicker="Property report"
        title="A report for your address"
        lede="The complimentary address report is a later connection to LeadPlus. It is not available in this demo."
      />
      <div className="page-body">
        <div className="wrap" style={{ maxWidth: "40rem" }}>
          <ReportForm />
        </div>
      </div>
    </>
  );
}
