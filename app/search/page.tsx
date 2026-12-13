import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SearchPanel } from "@/components/SearchPanel";

export const metadata: Metadata = {
  title: "Search",
  description: "Search homes for sale, for lease, and a short list of sold homes.",
};

export default function SearchPage() {
  return (
    <>
      <PageHero
        kicker="Search"
        title="Search homes"
        lede="Search homes for sale, for lease, and a short list of sold homes."
      />
      <div className="page-body">
        <div className="wrap">
          <SearchPanel />
        </div>
      </div>
    </>
  );
}
