import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { office } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact The Property Project in Leederville.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ about?: string | string[] }>;
}) {
  const params = await searchParams;
  const about = Array.isArray(params.about) ? (params.about[0] ?? "") : (params.about ?? "");

  return (
    <>
      <PageHero
        kicker="Contact"
        title="Talk with the team"
        lede="Call, email, or leave a note."
      />
      <div className="page-body">
        <div className="wrap contact-grid">
          <Reveal>
          <aside className="office">
            <h2>Office</h2>
            <p>{office.street}</p>
            <p>Mail: {office.mail}</p>
            <p>
              <a className="phone-line" href={office.phoneHref}>
                {office.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${office.email}`}>{office.email}</a>
            </p>
            <p>{office.licence}</p>
            <p>{office.abn}</p>
            <p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.street)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Maps
              </a>
            </p>
            <iframe
              className="map-frame"
              title="Map of 34a/285 Vincent Street, Leederville WA 6007"
              src={office.mapEmbed}
              loading="lazy"
            />
          </aside>
          </Reveal>
          <Reveal delay={70}>
            <ContactForm key={about} about={about} />
          </Reveal>
        </div>
      </div>
    </>
  );
}
