import type { Metadata } from "next";
import { ListingCard } from "@/components/ListingCard";
import { PageHero } from "@/components/PageHero";
import { RevealGrid } from "@/components/Reveal";
import { listingsByStatus } from "@/lib/listings";

export const metadata: Metadata = {
  title: "Recently sold",
  description: "A sample of homes sold by The Property Project. Prices are not shown.",
};

export default function RecentlySoldPage() {
  const homes = listingsByStatus("sold");

  return (
    <>
      <PageHero
        kicker="Sell"
        title="Recently sold"
        lede="Three sample sales. Prices are not shown."
      />
      <div className="page-body">
        <div className="wrap">
          <RevealGrid className="cards cards-3" preset="cards">
            {homes.map((listing) => (
              <ListingCard key={listing.slug} listing={listing} />
            ))}
          </RevealGrid>
        </div>
      </div>
    </>
  );
}
