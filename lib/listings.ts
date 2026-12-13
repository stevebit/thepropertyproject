import { photosForListing } from "@/lib/home-photos";

export type ListingStatus = "sale" | "lease" | "sold";

export type Listing = {
  slug: string;
  address: string;
  suburb: string;
  beds: number;
  baths: number;
  cars: number | null;
  priceLabel: string;
  /** Guide number for search only. Sales are dollars. Leases are weekly rent. Never show this raw. */
  priceValue: number | null;
  status: ListingStatus;
  headline: string;
  description: string;
  /** Longer public-page summary. Shown on the listing page only. */
  paragraphs?: string[];
  image?: string;
  /** Local gallery. The first path is also `image`. Sold homes stay without these. */
  images?: string[];
  propertyType?: string;
  available?: string;
  contact?: string;
};

const sourceListings: Listing[] = [
  {
    slug: "jedda-road-balcatta",
    address: "3/9 Jedda Road, Balcatta WA",
    suburb: "Balcatta",
    beds: 3,
    baths: 1,
    cars: 1,
    priceLabel: "From $695K",
    priceValue: 695000,
    status: "sale",
    headline: "Tucked away and beautifully presented",
    description:
      "A quiet three-bedroom home in Balcatta, tucked away and ready for its next owner. There are no strata fees.",
    paragraphs: [
      "Tucked away at the rear of a quiet, well-maintained complex, this three-bedroom villa is private, light, and more spacious than it first looks. There are no strata fees.",
      "The home is freshly painted, with a renovated bathroom, two separate living areas, and a private outdoor retreat. The open-plan kitchen, dining, and family area is the heart of the home. The kitchen has a four-burner gas cooktop and a generous pantry. A large split-system air conditioner serves the main living area.",
      "All three bedrooms have built-in robes. A separate toilet and a laundry with its own drying area cover the everyday practicalities. Outside, a paved courtyard with shade sails and easy-care garden beds gives outdoor space without a large backyard.",
      "A remote-controlled garage, room to park more cars, a lockable storeroom, and security screens sit with the privacy of a rear position. Balcatta shops, cafes, schools, and the Mitchell Freeway are close. To book an inspection, call Carl Casilli on 0403 009 814.",
    ],
    image: "/homes/jedda-road-balcatta/01.webp",
  },
  {
    slug: "palfrey-street-brabham",
    address: "102 Palfrey Street, Brabham",
    suburb: "Brabham",
    beds: 4,
    baths: 2,
    cars: 2,
    priceLabel: "Offers",
    priceValue: null,
    status: "sale",
    headline: "Room for a family in Brabham",
    description:
      "A four-bedroom family home in Brabham, offered for sale with space for everyday life and room to settle.",
    image: "/homes/palfrey-street-brabham/01.jpg",
  },
  {
    slug: "holbeck-street-doubleview",
    address: "212 Holbeck Street, Doubleview",
    suburb: "Doubleview",
    beds: 5,
    baths: 2,
    cars: 3,
    priceLabel: "Mid millions",
    priceValue: 2500000,
    status: "sale",
    headline: "A larger home in Doubleview",
    description:
      "A substantial five-bedroom home in Doubleview, guided in the mid millions, for a household that needs more room.",
    image: "/homes/holbeck-street-doubleview/01.webp",
  },
  {
    slug: "wanneroo-road-yokine",
    address: "7/216 Wanneroo Road, Yokine",
    suburb: "Yokine",
    beds: 2,
    baths: 1,
    cars: 1,
    priceLabel: "Offers",
    priceValue: null,
    status: "sale",
    headline: "A smaller home on Wanneroo Road",
    description:
      "A two-bedroom home on Wanneroo Road in Yokine, offered for sale and easy to reach from the inner north.",
    image: "/homes/wanneroo-road-yokine/01.webp",
  },
  {
    slug: "labouchere-road-como",
    address: "10/156 Labouchere Road, Como",
    suburb: "Como",
    beds: 3,
    baths: 1,
    cars: 1,
    priceLabel: "UNDER OFFER - Low to Mid $800's",
    priceValue: null,
    status: "sale",
    headline: "A three-bedroom unit in Como",
    description:
      "A three-bedroom unit on Labouchere Road in Como. It is under offer, with a guide in the low to mid $800s.",
    image: "/homes/labouchere-road-como/01.webp",
    propertyType: "Unit",
  },
  {
    slug: "4-melissa-street-duncraig",
    address: "4 Melissa Street, Duncraig",
    suburb: "Duncraig",
    beds: 4,
    baths: 2,
    cars: 2,
    priceLabel: "Low Millions",
    priceValue: null,
    status: "sale",
    headline: "A four-bedroom home in Duncraig",
    description:
      "A four-bedroom house on Melissa Street in Duncraig, offered for sale in the low millions.",
    image: "/homes/4-melissa-street-duncraig/01.jpg",
    propertyType: "House",
  },
  {
    slug: "6-melissa-street-duncraig",
    address: "6 Melissa Street, Duncraig",
    suburb: "Duncraig",
    beds: 3,
    baths: 1,
    cars: 1,
    priceLabel: "Low Millions",
    priceValue: null,
    status: "sale",
    headline: "A three-bedroom home in Duncraig",
    description:
      "A three-bedroom house at 6 Melissa Street in Duncraig, offered for sale in the low millions.",
    image: "/homes/6-melissa-street-duncraig/01.webp",
    propertyType: "House",
  },
  {
    slug: "paludosa-link-banksia-grove",
    address: "11 Paludosa Link, Banksia Grove",
    suburb: "Banksia Grove",
    beds: 3,
    baths: 2,
    cars: 2,
    priceLabel: "Offers",
    priceValue: null,
    status: "sale",
    headline: "A three-bedroom home in Banksia Grove",
    description:
      "A three-bedroom house on Paludosa Link in Banksia Grove, offered for sale.",
    image: "/homes/paludosa-link-banksia-grove/01.webp",
    propertyType: "House",
  },
  {
    slug: "sholl-place-greenwood",
    address: "1 Sholl Place, Greenwood",
    suburb: "Greenwood",
    beds: 4,
    baths: 2,
    cars: 3,
    priceLabel: "UNDER OFFER - From $1.2m",
    priceValue: 1200000,
    status: "sale",
    headline: "A four-bedroom home in Greenwood",
    description:
      "A four-bedroom house on Sholl Place in Greenwood. It is under offer, from $1.2 million.",
    image: "/homes/sholl-place-greenwood/01.jpg",
    propertyType: "House",
  },
  {
    slug: "tambora-bend-madeley",
    address: "11 Tambora Bend, Madeley",
    suburb: "Madeley",
    beds: 4,
    baths: 2,
    cars: 2,
    priceLabel: "Offers",
    priceValue: null,
    status: "sale",
    headline: "A four-bedroom home in Madeley",
    description:
      "A four-bedroom house on Tambora Bend in Madeley, offered for sale.",
    image: "/homes/tambora-bend-madeley/01.webp",
    propertyType: "House",
  },
  {
    slug: "mandarin-road-upper-swan",
    address: "10 Mandarin Road, Upper Swan",
    suburb: "Upper Swan",
    beds: 3,
    baths: 2,
    cars: 2,
    priceLabel: "$775,000",
    priceValue: 775000,
    status: "sale",
    headline: "A three-bedroom home in Upper Swan",
    description:
      "A three-bedroom house on Mandarin Road in Upper Swan, offered for sale at $775,000.",
    image: "/homes/mandarin-road-upper-swan/01.webp",
    propertyType: "House",
  },
  {
    slug: "oxford-street-leederville",
    address: "16/238 Oxford Street, Leederville",
    suburb: "Leederville",
    beds: 2,
    baths: 2,
    cars: null,
    priceLabel: "$950 per week",
    priceValue: 950,
    status: "lease",
    headline: "An apartment on Oxford Street",
    description:
      "A two-bedroom apartment in Leederville, available now. Contact Sandy Burke to arrange a time to view it.",
    paragraphs: [
      "No expense has been spared on this two-bedroom, two-bathroom apartment, with Leederville’s culture, dining, and entertainment on the doorstep.",
      "Lake Monger is the local park for a walk or a run. Beatty Park, Loftus Recreation Centre, and a yoga studio are close. The complex includes a swimming pool, a guest lounge, two secure car bays, and a storage unit.",
      "The apartment has a spacious rear courtyard, open-plan living and dining, and a kitchen with ILVE appliances, a built-in fridge, a wine fridge, and a dishwasher. The master bedroom has a walk-through wardrobe and an ensuite. The second bedroom is separate, with built-in robes and a bathroom beside it.",
      "There is a separate laundry and extra storage. Only small pets will be considered on application. Contact Sandy Burke on 0405 416 857.",
    ],
    image: "/homes/oxford-street-leederville/01.jpg",
    propertyType: "Apartment",
    available: "4 December 2026",
    contact: "Sandy Burke",
  },
  {
    slug: "dunedin-street-mount-hawthorn",
    address: "28b Dunedin Street, Mount Hawthorn",
    suburb: "Mount Hawthorn",
    beds: 3,
    baths: 1,
    cars: 1,
    priceLabel: "$890 per week",
    priceValue: 890,
    status: "lease",
    headline: "Close to the Mount Hawthorn village",
    description:
      "A three-bedroom home in Mount Hawthorn, offered for lease near the shops, cafes, and everyday streets of the village.",
    image: "/homes/dunedin-street-mount-hawthorn/01.jpg",
  },
  {
    slug: "bridgewater-drive-kallaroo",
    address: "38 Bridgewater Drive, Kallaroo",
    suburb: "Kallaroo",
    beds: 4,
    baths: 2,
    cars: 1,
    priceLabel: "$920 per week",
    priceValue: 920,
    status: "lease",
    headline: "A family house in Kallaroo",
    description:
      "A four-bedroom house in Kallaroo, offered for lease for a household looking north of the river.",
    image: "/homes/bridgewater-drive-kallaroo/01.jpg",
  },
  {
    slug: "abba-lane-south-guildford",
    address: "19 Abba Lane, South Guildford",
    suburb: "South Guildford",
    beds: 4,
    baths: 2,
    cars: null,
    priceLabel: "$1,000 per week",
    priceValue: 1000,
    status: "lease",
    headline: "A four-bedroom home in South Guildford",
    description:
      "A four-bedroom house on Abba Lane in South Guildford, offered for lease at $1,000 per week.",
    image: "/homes/abba-lane-south-guildford/01.jpg",
    propertyType: "House",
    available: "29 June 2026",
  },
  {
    slug: "douro-place-west-perth",
    address: "12/2 Douro Place, West Perth",
    suburb: "West Perth",
    beds: 2,
    baths: 2,
    cars: 1,
    priceLabel: "Sold",
    priceValue: null,
    status: "sold",
    headline: "A sold home in West Perth",
    description:
      "A two-bedroom home in West Perth. The sale is complete. The price is not shown in this demo.",
  },
  {
    slug: "kumquat-street-upper-swan",
    address: "21 Kumquat Street, Upper Swan",
    suburb: "Upper Swan",
    beds: 4,
    baths: 2,
    cars: 2,
    priceLabel: "Sold",
    priceValue: null,
    status: "sold",
    headline: "A sold home in Upper Swan",
    description:
      "A four-bedroom home in Upper Swan. The sale is complete. The price is not shown in this demo.",
  },
  {
    slug: "westwind-place-currambine",
    address: "8 Westwind Place, Currambine",
    suburb: "Currambine",
    beds: 4,
    baths: 2,
    cars: 2,
    priceLabel: "Sold",
    priceValue: null,
    status: "sold",
    headline: "A sold home in Currambine",
    description:
      "A four-bedroom home in Currambine. The sale is complete. The price is not shown in this demo.",
  },
];

function attachLocalPhotos(listing: Listing): Listing {
  if (listing.status === "sold") return listing;
  const images = photosForListing(listing.slug, listing.address);
  if (images.length === 0) return listing;
  return { ...listing, image: images[0], images };
}

export const listings: Listing[] = sourceListings.map(attachLocalPhotos);

export type SearchFilters = {
  type: "all" | ListingStatus;
  suburb: string;
  minBeds: number;
  maxPrice: number | null;
};

export function statusLabel(status: ListingStatus): string {
  if (status === "sale") return "For sale";
  if (status === "lease") return "For lease";
  return "Sold";
}

const monthIndex: Record<string, number> = {
  january: 0,
  february: 1,
  march: 2,
  april: 3,
  may: 4,
  june: 5,
  july: 6,
  august: 7,
  september: 8,
  october: 9,
  november: 10,
  december: 11,
};

/** Dates before 13 December 2026 are already past for this demo. */
export function availableText(value?: string): string | undefined {
  if (!value) return undefined;
  const match = value.trim().match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (!match) return `Available ${value}`;
  const month = monthIndex[match[2].toLowerCase()];
  if (month === undefined) return `Available ${value}`;
  const date = new Date(Number(match[3]), month, Number(match[1]));
  const cutoff = new Date(2026, 11, 13);
  if (date < cutoff) return "Available now";
  return `Available ${value}`;
}

export function listingFacts(listing: Listing): string {
  const parts = [
    `${listing.beds} ${listing.beds === 1 ? "bed" : "beds"}`,
    `${listing.baths} ${listing.baths === 1 ? "bath" : "baths"}`,
  ];
  if (listing.cars) {
    parts.push(`${listing.cars} ${listing.cars === 1 ? "car" : "cars"}`);
  }
  return parts.join(" · ");
}

export function getListing(slug: string): Listing | undefined {
  return listings.find((listing) => listing.slug === slug);
}

export function listingsByStatus(status: ListingStatus): Listing[] {
  return listings.filter((listing) => listing.status === status);
}

export function filterListings(items: Listing[], filters: SearchFilters): Listing[] {
  const suburb = filters.suburb.trim().toLowerCase();
  return items.filter((item) => {
    if (filters.type !== "all" && item.status !== filters.type) return false;
    if (suburb) {
      const haystack = `${item.address} ${item.suburb}`.toLowerCase();
      if (!haystack.includes(suburb)) return false;
    }
    if (filters.minBeds > 0 && item.beds < filters.minBeds) return false;
    if (filters.maxPrice !== null && filters.type !== "sold") {
      if (item.priceValue === null) return false;
      // Weekly rents in this sample are under 10,000. Sale guides are dollars above that.
      if (filters.type === "all") {
        const weekly = filters.maxPrice < 10000;
        if (weekly && item.status !== "lease") return false;
        if (!weekly && item.status !== "sale") return false;
      }
      if (item.priceValue > filters.maxPrice) return false;
    }
    return true;
  });
}
