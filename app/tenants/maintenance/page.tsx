import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Emergency maintenance",
  description: "Urgent and non-urgent repair guidance for tenants of The Property Project.",
};

const urgentRepairs = [
  "A burst hot water service",
  "A blocked or broken toilet system",
  "A serious roof leak",
  "A gas leak",
  "A dangerous electrical fault",
  "Flooding or serious flood damage",
  "Serious storm or fire damage",
  "A failure or breakdown of any essential service provided by the landlord or agent for hot water, cooking, heating, or laundering",
  "A failure or breakdown of the gas, electricity, or water supply",
  "Any fault or damage that makes the rented property unsafe or insecure",
  "An appliance, fitting, or fixture which is not working properly and causes a substantial amount of water to be wasted",
  "A serious fault in a lift or staircase in the rented premises",
];

const trades = [
  { name: "Life threatening emergency (Police, Fire, Ambulance)", phone: "000", href: "tel:000" },
  { name: "Electrical — Dohmen Electrical Pty Ltd", phone: "0420 210 240", href: "tel:+61420210240" },
  { name: "Plumbing — All Clear Plumbing", phone: "0457 495 086", href: "tel:+61457495086" },
  { name: "Natural disasters (storm, fire, flood) — SES", phone: "132 500", href: "tel:132500" },
  { name: "Locksmith — Locksmith Ninja", phone: "0413 320 222", href: "tel:+61413320222" },
  { name: "Locksmith — A1 Locksmith", phone: "9370 2943", href: "tel:93702943" },
  { name: "Glass — Balcatta Glass", phone: "08 9240 4422", href: "tel:+61892404422" },
  { name: "Roofing — Renewed Property Services", phone: "0480 253 850", href: "tel:+61480253850" },
];

const managers = [
  { name: "Pille", email: "pille@thepropertyproject.com.au", phone: "0424 103 081", href: "tel:+61424103081" },
  { name: "Sandy", email: "sandy@thepropertyproject.com.au", phone: "0405 416 857", href: "tel:+61405416857" },
  { name: "Samantha", email: "Samantha@thepropertyproject.com.au", phone: "0433 924 318", href: "tel:+61433924318" },
  { name: "Lee", email: "Lee@thepropertyproject.com.au", phone: "0421 483 939", href: "tel:+61421483939" },
];

export default function MaintenancePage() {
  return (
    <>
      <PageHero
        kicker="Tenants"
        title="Emergency maintenance"
        lede="Non-urgent repairs go through the property manager. Urgent repairs follow the public list below."
      />
      <div className="page-body">
        <div className="wrap prose">
          <p>
            For any non-urgent maintenance, log the job on your PropertyMe portal. If you do not have access,
            contact your property manager and they will assist you. Non-urgent repairs go through the property
            manager.
          </p>
          <h2>Urgent repairs</h2>
          <p>
            These are the kinds of urgent repair named in the public tenant guidance, drawn from the
            Residential Tenancies Act:
          </p>
          <ul className="plain-list">
            {urgentRepairs.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            To report an emergency repair inside business hours, call or email your property manager. Outside
            normal business hours, call one of these companies.
          </p>
          <h2>Emergency contacts</h2>
          <ul className="plain-list">
            {trades.map((trade) => (
              <li key={trade.name}>
                {trade.name}: <a href={trade.href}>{trade.phone}</a>
              </li>
            ))}
          </ul>
          <h2>Property managers</h2>
          <ul className="plain-list">
            {managers.map((person) => (
              <li key={person.email}>
                {person.name} — <a href={`mailto:${person.email}`}>{person.email}</a>{" "}
                <a href={person.href}>{person.phone}</a>
              </li>
            ))}
          </ul>
          <p className="map-note">This page follows the public tenant guidance. It is not legal advice.</p>
        </div>
      </div>
    </>
  );
}
