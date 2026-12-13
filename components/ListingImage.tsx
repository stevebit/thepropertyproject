"use client";

import { useState } from "react";

export function ListingImage({
  src,
  alt,
  emptyLabel,
  fit = "cover",
}: {
  src?: string;
  alt: string;
  emptyLabel?: string;
  fit?: "cover" | "contain";
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    const label = emptyLabel || "The Property Project";
    return (
      <div
        className={emptyLabel ? "photo-fallback is-sold" : "photo-fallback"}
        role="img"
        aria-label={emptyLabel || alt || label}
      >
        <span>{label}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={fit === "contain" ? "fit-contain" : undefined}
      onError={() => setFailed(true)}
    />
  );
}
