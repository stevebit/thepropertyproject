import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { office } from "@/lib/site";

export const metadata: Metadata = {
  title: "Emergency maintenance",
  description: "Who tenants should call for urgent repairs. Demo guidance, not legal advice.",
};

export default function MaintenancePage() {
  return (
    <>
      <PageHero
        kicker="Tenants"
        title="Emergency maintenance"
        lede="This is demo guidance, not legal advice."
      />
      <div className="page-body">
        <div className="wrap prose">
          <p>
            For urgent repairs that affect health or safety, call the agency on{" "}
            <a href={office.phoneHref}>{office.phone}</a>. Examples are a burst water pipe, a gas leak, no
            power, or a fire.
          </p>
          <p>Non-urgent repairs go through the property manager.</p>
          <p className="map-note">This page is demo guidance, not legal advice.</p>
        </div>
      </div>
    </>
  );
}
