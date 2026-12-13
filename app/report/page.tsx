import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ReportForm } from "@/components/ReportForm";

export const metadata: Metadata = {
  title: "Property report",
  description: "The live property report is not connected in this demo.",
};

function one(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
  return raw.trim().slice(0, 200);
}

export default async function ReportPage({
  searchParams,
}: {
  searchParams: Promise<{ address?: string | string[]; kind?: string | string[] }>;
}) {
  const params = await searchParams;
  const address = one(params.address);
  const kindValue = one(params.kind);
  const kind = kindValue === "rental" ? "Rental report" : kindValue === "sales" ? "Sales report" : "";

  return (
    <>
      <PageHero
        kicker="Property report"
        title="A report for your address"
        lede="The live report is not connected in this demo."
      />
      <div className="page-body">
        <div className="wrap" style={{ maxWidth: "40rem" }}>
          <div className="report-note" role="status">
            {address ? (
              <p>
                Address: <strong>{address}</strong>
              </p>
            ) : (
              <p>Enter an address to see it here. The live report is still not connected.</p>
            )}
            {kind ? <p>Report type: {kind}</p> : null}
            <p>The live report is not connected in this demo. This page does not load a report.</p>
          </div>
          {address ? null : (
            <div style={{ marginTop: "1.25rem" }}>
              <ReportForm />
            </div>
          )}
          <p>
            <Link href="/">Back to the homepage</Link>
          </p>
        </div>
      </div>
    </>
  );
}
