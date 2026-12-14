import Link from "next/link";
import { availableText, listingFacts, statusLabel, type Listing } from "@/lib/listings";
import { ListingImage } from "@/components/ListingImage";

export function ListingCard({ listing }: { listing: Listing }) {
  const availability = availableText(listing.available);

  return (
    <Link className="listing-card" href={`/listings/${listing.slug}`}>
      <div className="photo">
        <ListingImage
          src={listing.image}
          alt=""
          emptyLabel={listing.status === "sold" ? "Sold" : undefined}
        />
        <span className="photo-status">{statusLabel(listing.status)}</span>
      </div>
      <div className="listing-body">
        <p className="address">{listing.address}</p>
        <h3>{listing.headline}</h3>
        <p className="price">{listing.priceLabel}</p>
        <p className="listing-meta">
          {listing.propertyType ? `${listing.propertyType} · ` : ""}
          {listingFacts(listing)}
        </p>
        {availability || listing.contact ? (
          <p className="listing-submeta">
            {[availability, listing.contact ? `Contact ${listing.contact}` : null]
              .filter(Boolean)
              .join(" · ")}
          </p>
        ) : null}
      </div>
    </Link>
  );
}
