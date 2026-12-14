import type { Metadata } from "next";
import Link from "next/link";
import { ListingCard } from "@/components/ListingCard";
import { PageHero } from "@/components/PageHero";
import { RevealGrid } from "@/components/Reveal";
import { listingsByStatus } from "@/lib/listings";

export const metadata: Metadata = {
  title: "Homes for sale",
  description: "Current homes for sale with The Property Project in Perth.",
};

export default function BuyPage() {
  const homes = listingsByStatus("sale");

  return (
    <>
      <PageHero
        kicker="Buy"
        title="Homes for sale"
        lede="Current homes for sale."
      />
      <div className="page-body">
        <div className="wrap">
          <p className="page-action">
            <Link className="btn btn-primary" href="/search">
              Search homes
            </Link>
          </p>
          <RevealGrid className="cards" preset="cards">
            {homes.map((listing) => (
              <ListingCard key={listing.slug} listing={listing} />
            ))}
          </RevealGrid>
        </div>
      </div>
    </>
  );
}
