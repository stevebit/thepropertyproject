"use client";

import { useState } from "react";
import { ListingCard } from "@/components/ListingCard";
import { listingsByStatus, type ListingStatus } from "@/lib/listings";

export function HomeListings() {
  const [tab, setTab] = useState<Extract<ListingStatus, "lease" | "sale">>("sale");
  const items = listingsByStatus(tab);

  return (
    <div>
      <div className="tabs" role="tablist" aria-label="Sample homes">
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
      <div className="cards cards-3">
        {items.map((listing) => (
          <ListingCard key={listing.slug} listing={listing} />
        ))}
      </div>
    </div>
  );
}
