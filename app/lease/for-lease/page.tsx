import type { Metadata } from "next";
import Link from "next/link";
import { ListingCard } from "@/components/ListingCard";
import { PageHero } from "@/components/PageHero";
import { RevealGrid } from "@/components/Reveal";
import { listingsByStatus } from "@/lib/listings";

export const metadata: Metadata = {
  title: "For lease",
  description: "Current homes for lease with The Property Project.",
};

export default async function ForLeasePage({
  searchParams,
}: {
  searchParams: Promise<{ sort?: string | string[] }>;
}) {
  const params = await searchParams;
  const sortValue = Array.isArray(params.sort) ? params.sort[0] : params.sort;
  const sort = sortValue === "suburb" || sortValue === "price" ? sortValue : "";
  const homes = [...listingsByStatus("lease")];
  if (sort === "price") {
    homes.sort((a, b) => (a.priceValue ?? Number.MAX_SAFE_INTEGER) - (b.priceValue ?? Number.MAX_SAFE_INTEGER));
  }
  if (sort === "suburb") {
    homes.sort((a, b) => a.suburb.localeCompare(b.suburb, "en"));
  }

  return (
    <>
      <PageHero
        kicker="Lease"
        title="Homes for lease"
        lede="Current homes for lease."
      />
      <div className="page-body">
        <div className="wrap">
          <nav className="tabs" aria-label="Sort homes">
            <Link className={sort === "price" ? "tab is-on" : "tab"} href="/lease/for-lease?sort=price">
              Price
            </Link>
            <Link className={sort === "suburb" ? "tab is-on" : "tab"} href="/lease/for-lease?sort=suburb">
              Suburb
            </Link>
          </nav>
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
