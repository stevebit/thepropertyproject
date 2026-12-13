import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Why choose us",
  description: "The Property Project is a social enterprise founded in Perth in 2017 by Lee Hitchcock.",
};

export default function WhyChoosePage() {
  return (
    <>
      <PageHero
        kicker="About"
        title="Why choose The Property Project"
        lede="A social enterprise with a conscience, created in 2017."
      />
      <div className="page-body">
        <div className="wrap prose">
          <p>
            The Property Project is a social enterprise with a conscience. We are a real estate company like no
            one has seen before.
          </p>
          <p>
            Lee Hitchcock created it in 2017, with a view to giving back and helping people who are less
            fortunate, while redefining what customer service means. Many companies say they value customer
            service. Here, it stays in the DNA of the work.
          </p>
          <p>
            The agency was created at a time when homelessness was at its worst in decades, and when customer
            service often fell short. We let our actions speak. Actions speak louder than words.
          </p>
          <p>
            Our co-founder Lee Hitchcock built an enterprise that does not follow traditional real estate
            practice. Her caring, gentle nature and her business mindset are a rare mix. She is a visionary, and
            she places her clients’ expectations above all else.
          </p>
          <p>
            Lee has been in the profession since 2005. She has a wealth of experience, and she has vowed to use
            that experience, together with her work with the Doorways Homeless Assistance Program, to create an
            enterprise that makes a difference.
          </p>
          <p>
            It does not start and finish with Lee. This is where you come in. We promise to redirect profits
            from the enterprise back to assisting people experiencing homelessness in Perth. For every home we
            lease, together we make a difference.
          </p>
          <p>
            Our promise to you is a service like no other. Our promise to people without a home is to increase
            the quality of their lives. Homelessness is not only a crisis. It is a test of our humanity. If you
            are anything like us, we intend to pass that test.
          </p>
          <p className="pull">Join us, and together let’s make a difference.</p>
        </div>
      </div>
    </>
  );
}
