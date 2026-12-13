import type { Metadata } from "next";
import { ListingCard } from "@/components/ListingCard";
import { PageHero } from "@/components/PageHero";
import { listingsByStatus } from "@/lib/listings";

export const metadata: Metadata = {
  title: "For lease",
  description: "Current homes for lease with The Property Project.",
};

export default function ForLeasePage() {
  const homes = listingsByStatus("lease");

  return (
    <>
      <PageHero
        kicker="Lease"
        title="Homes for lease"
        lede="Current homes for lease."
      />
      <div className="page-body">
        <div className="wrap">
          <div className="cards cards-3">
            {homes.map((listing) => (
              <ListingCard key={listing.slug} listing={listing} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
