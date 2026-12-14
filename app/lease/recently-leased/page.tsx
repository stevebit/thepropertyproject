import type { Metadata } from "next";
import { ListingImage } from "@/components/ListingImage";
import { PageHero } from "@/components/PageHero";
import { RevealGrid } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Recently leased",
  description: "A sample of homes recently leased by The Property Project.",
};

const homes = [
  {
    address: "5 Andorra Way, Alkimos",
    image: "/homes/mandarin-road-upper-swan/01.webp",
  },
  {
    address: "4a Rush Cove, Gwelup",
    image: "/homes/sholl-place-greenwood/01.jpg",
  },
  {
    address: "15C Stockwell Way, Kingsley",
    image: "/homes/4-melissa-street-duncraig/01.jpg",
  },
  {
    address: "15 Rowlands Court, Padbury",
    image: "/homes/tambora-bend-madeley/01.webp",
  },
  {
    address: "24 Leonora Street, Como",
    image: "/homes/holbeck-street-doubleview/01.webp",
  },
  {
    address: "16 Tennyson Street, Leederville",
    image: "/homes/wanneroo-road-yokine/01.webp",
  },
];

export default function RecentlyLeasedPage() {
  return (
    <>
      <PageHero
        kicker="Lease"
        title="Recently leased"
        lede="A short sample of homes the agency has leased. The photos are from this demo’s image library. They are not the photos of these leased homes."
      />
      <div className="page-body">
        <div className="wrap">
          <RevealGrid className="cards cards-3" preset="cards">
            {homes.map((home) => (
              <article className="listing-card" key={home.address}>
                <div className="photo">
                  <ListingImage src={home.image} alt="" />
                </div>
                <div className="listing-body">
                  <p className="badge">Leased</p>
                  <h3>{home.address}</h3>
                  <p className="muted">Sample photo</p>
                </div>
              </article>
            ))}
          </RevealGrid>
        </div>
      </div>
    </>
  );
}
