import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Why choose us",
  description: "The Property Project is a social enterprise founded in Perth in 2017.",
};

export default function WhyChoosePage() {
  return (
    <>
      <PageHero
        kicker="About"
        title="Real estate with a conscience"
        lede="The Property Project was founded in 2017 by Lee Hitchcock."
      />
      <div className="page-body">
        <div className="wrap prose">
          <p>
            This is a social enterprise. Profit is directed to people experiencing homelessness in Perth,
            through the Doorways Homeless Assistance Program.
          </p>
          <p>Each home we lease is part of that promise.</p>
          <p className="pull">Experience real estate with a conscience.</p>
        </div>
      </div>
    </>
  );
}
