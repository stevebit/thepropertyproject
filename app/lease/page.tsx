import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Lease and property management",
  description: "Property management and leasing with The Property Project in Perth.",
};

const duties = [
  ["Advertise", "We present the home and invite suitable tenants."],
  ["Inspections", "We inspect the property and keep a clear record."],
  ["Screening", "We check applications before a tenancy begins."],
  ["Condition reports", "We record the condition of the home at the right times."],
  ["Induction", "We settle a new tenant in and explain how the tenancy works."],
  ["Accounts", "We look after rent and the money side of the management."],
  ["Repairs", "We coordinate repairs and keep the owner informed."],
  ["Conduit", "We are the link between the owner and the tenant."],
  ["Risk", "We watch for issues early and act to reduce them."],
];

export default function LeasePage() {
  return (
    <>
      <PageHero
        kicker="Lease"
        title="Leasing and property management"
        lede="Landlords get ongoing care of the home, with communication and attention to the details that keep a tenancy steady."
      />
      <div className="page-body">
        <div className="wrap">
          <div className="prose">
            <h2>What management covers</h2>
            <ul className="duty-list">
              {duties.map(([title, text]) => (
                <li key={title}>
                  <strong>{title}</strong>
                  {text}
                </li>
              ))}
            </ul>
            <div className="actions">
              <Link className="btn btn-primary" href="/lease/request-appraisal">
                Rental appraisal
              </Link>
              <Link className="btn btn-line" href="/lease/for-lease">
                Homes for lease
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
