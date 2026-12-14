import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ListingImage } from "@/components/ListingImage";
import { ShareListing } from "@/components/ShareListing";
import { availableText, getListing, listingFacts, listings, statusLabel } from "@/lib/listings";
import { getPersonByName } from "@/lib/team";

export function generateStaticParams() {
  return listings.map((listing) => ({ slug: listing.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const listing = getListing(slug);
  if (!listing) return { title: "Home" };
  return { title: listing.address, description: listing.headline };
}

function backLink(status: "sale" | "lease" | "sold") {
  if (status === "lease") return { href: "/lease/for-lease", label: "Homes for lease" };
  if (status === "sold") return { href: "/sell/recently-sold", label: "Recently sold" };
  return { href: "/buy", label: "Homes for sale" };
}

export default async function ListingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const listing = getListing(slug);
  if (!listing) notFound();
  const back = backLink(listing.status);
  const contactPerson = listing.contact ? getPersonByName(listing.contact) : undefined;
  const gallery = listing.images?.length ? listing.images : listing.image ? [listing.image] : [];
  const [lead, ...rest] = gallery;
  const when = availableText(listing.available);

  return (
    <div className="page-body">
      <div className="wrap">
        <p className="breadcrumb-back">
          <Link className="editorial-link" href={back.href}>
            <span aria-hidden="true">←</span> {back.label}
          </Link>
        </p>
        <div className="listing-layout">
          <div className="photo photo-main reveal-on-load">
            <ListingImage
              src={lead}
              alt={listing.address}
              emptyLabel={listing.status === "sold" ? "Sold" : undefined}
              fit="contain"
            />
          </div>
          <div className="listing-facts">
            <div className="reveal-on-load reveal-delay">
            <p className="kicker">{statusLabel(listing.status)}</p>
            <h1>{listing.address}</h1>
            <p className="price">{listing.priceLabel}</p>
            <ul className="facts" aria-label="Property facts">
              <li>{listingFacts(listing)}</li>
              {listing.propertyType ? <li>{listing.propertyType}</li> : null}
              {when ? <li>{when}</li> : null}
            </ul>
            {listing.contact ? (
              <p className="plain listing-agent">
                Contact{" "}
                {contactPerson ? (
                  <Link href={`/team/${contactPerson.slug}`}>{listing.contact}</Link>
                ) : (
                  listing.contact
                )}
              </p>
            ) : null}
            <div className="listing-copy">
              <p>{listing.description}</p>
              {listing.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ShareListing title={listing.address} />
            <p className="page-action">
              <Link
                className="btn btn-primary"
                href={`/contact?about=${encodeURIComponent(listing.address)}`}
              >
                Ask about this home
              </Link>
            </p>
            </div>
          </div>
          {rest.length > 0 ? (
            <div className="photo-rest">
              {rest.map((src, index) => (
                <div className="photo" key={src}>
                  <ListingImage
                    src={src}
                    alt={`${listing.address}, photo ${index + 2}`}
                    fit="contain"
                  />
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
