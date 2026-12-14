"use client";

import { useMemo, useState } from "react";
import { ListingCard } from "@/components/ListingCard";
import { RevealGrid } from "@/components/Reveal";
import { filterListings, listings, type ListingStatus } from "@/lib/listings";

export function SearchPanel() {
  const [type, setType] = useState<"all" | ListingStatus>("all");
  const [suburb, setSuburb] = useState("");
  const [minBeds, setMinBeds] = useState(0);
  const [maxPrice, setMaxPrice] = useState("");

  const filtersOn =
    type !== "all" || suburb.trim() !== "" || minBeds > 0 || maxPrice.trim() !== "";

  const results = useMemo(() => {
    const parsed = maxPrice.trim() === "" ? null : Number(maxPrice);
    return filterListings(listings, {
      type,
      suburb,
      minBeds,
      maxPrice: parsed !== null && Number.isFinite(parsed) ? parsed : null,
    });
  }, [type, suburb, minBeds, maxPrice]);

  function clearFilters() {
    setType("all");
    setSuburb("");
    setMinBeds(0);
    setMaxPrice("");
  }

  const priceLabel = type === "lease" ? "Max rent per week" : "Max price";

  return (
    <div>
      <form className="filters" role="search" onSubmit={(event) => event.preventDefault()}>
        <div className="field">
          <label htmlFor="search-type">Type</label>
          <select
            id="search-type"
            value={type}
            onChange={(event) => {
              const next = event.target.value as "all" | ListingStatus;
              setType(next);
              if (next === "sold") setMaxPrice("");
            }}
          >
            <option value="all">All</option>
            <option value="sale">For sale</option>
            <option value="lease">For lease</option>
            <option value="sold">Sold</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="search-suburb">Suburb</label>
          <input
            id="search-suburb"
            value={suburb}
            placeholder="Leederville"
            onChange={(event) => setSuburb(event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="search-beds">Min beds</label>
          <select
            id="search-beds"
            value={minBeds}
            onChange={(event) => setMinBeds(Number(event.target.value))}
          >
            <option value={0}>Any</option>
            <option value={1}>1+</option>
            <option value={2}>2+</option>
            <option value={3}>3+</option>
            <option value={4}>4+</option>
            <option value={5}>5+</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="search-price">{priceLabel}</label>
          <input
            id="search-price"
            inputMode="numeric"
            value={maxPrice}
            placeholder={type === "lease" ? "950" : type === "sale" ? "700000" : ""}
            disabled={type === "sold"}
            onChange={(event) => setMaxPrice(event.target.value.replace(/[^\d]/g, ""))}
          />
        </div>
      </form>
      {filtersOn ? (
        <p className="page-action">
          <button type="button" className="btn btn-line" onClick={clearFilters}>
            Clear
          </button>
        </p>
      ) : null}
      <p>
        {results.length} {results.length === 1 ? "home" : "homes"}
      </p>
      {results.length === 0 ? (
        <div className="empty-results">
          <p>No homes match those filters.</p>
          <button type="button" className="btn btn-line" onClick={clearFilters}>
            Clear filters
          </button>
        </div>
      ) : (
        <RevealGrid className="cards" preset="cards">
          {results.map((listing) => (
            <ListingCard key={listing.slug} listing={listing} />
          ))}
        </RevealGrid>
      )}
    </div>
  );
}
