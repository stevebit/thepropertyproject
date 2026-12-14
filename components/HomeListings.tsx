"use client";

import Link from "next/link";
import { useState } from "react";
import { ListingCard } from "@/components/ListingCard";
import { Reveal, RevealGrid } from "@/components/Reveal";
import { listingsByStatus, type ListingStatus } from "@/lib/listings";

export function HomeListings() {
  const [tab, setTab] = useState<Extract<ListingStatus, "lease" | "sale">>("sale");
  const allItems = listingsByStatus(tab);
  const featured = allItems.slice(0, 6);
  const moreHref = tab === "sale" ? "/buy" : "/lease/for-lease";
  const moreLabel = tab === "sale" ? `View all ${allItems.length} homes for sale` : "View all homes for lease";

  return (
    <div>
      <Reveal>
      <div className="tabs-bar">
        <div className="tabs" role="tablist" aria-label="Featured Perth homes">
          <button
            className={tab === "sale" ? "tab is-on" : "tab"}
            type="button"
            role="tab"
            aria-selected={tab === "sale"}
            onClick={() => setTab("sale")}
          >
            For sale
          </button>
          <button
            className={tab === "lease" ? "tab is-on" : "tab"}
            type="button"
            role="tab"
            aria-selected={tab === "lease"}
            onClick={() => setTab("lease")}
          >
            For lease
          </button>
        </div>
        <Link className="editorial-link" href={moreHref}>
          {moreLabel} <span aria-hidden="true">→</span>
        </Link>
      </div>
      </Reveal>
      <RevealGrid className="cards cards-3" preset="cards">
        {featured.map((listing) => (
          <ListingCard key={listing.slug} listing={listing} />
        ))}
      </RevealGrid>
    </div>
  );
}
