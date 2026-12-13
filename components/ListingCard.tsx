import Link from "next/link";
import { availableText, listingFacts, statusLabel, type Listing } from "@/lib/listings";
import { ListingImage } from "@/components/ListingImage";

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Link className="listing-card" href={`/listings/${listing.slug}`}>
      <div className="photo">
        <ListingImage
          src={listing.image}
          alt=""
          emptyLabel={listing.status === "sold" ? "Sold" : undefined}
        />
      </div>
      <div className="listing-body">
        <p className="badge">{statusLabel(listing.status)}</p>
        <h3>{listing.headline}</h3>
        <p className="address">{listing.address}</p>
        <p className="price">{listing.priceLabel}</p>
        <p className="muted">
          {listing.propertyType ? `${listing.propertyType} · ` : ""}
          {listingFacts(listing)}
        </p>
        {availableText(listing.available) ? (
          <p className="muted">{availableText(listing.available)}</p>
        ) : null}
        {listing.contact ? <p className="muted">Contact {listing.contact}</p> : null}
      </div>
    </Link>
  );
}
