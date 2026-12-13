import manifest from "../public/homes/manifest.json";

type ManifestHome = {
  address: string;
  status: string;
  images: string[];
};

function compact(value: string): string {
  return value
    .toLowerCase()
    .replace(/\bwestern australia\b/g, " ")
    .replace(/\bwa\b/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function folderSlug(images: string[]): string {
  const path = images[0] ?? "";
  const match = path.match(/^\/homes\/([^/]+)\//);
  return match?.[1] ?? "";
}

const currentHomes = (manifest.homes as ManifestHome[]).filter(
  (home) => home.status === "sale" || home.status === "lease",
);

/** Local photo paths for a current listing. Sold homes are not matched. */
export function photosForListing(slug: string, address: string): string[] {
  const addressKey = compact(address);
  const match = currentHomes.find((home) => {
    const images = Array.isArray(home.images) ? home.images : [];
    if (folderSlug(images) === slug) return true;
    return compact(home.address) === addressKey;
  });
  if (!match || !Array.isArray(match.images)) return [];
  return match.images.filter((src) => typeof src === "string" && src.startsWith("/homes/"));
}
