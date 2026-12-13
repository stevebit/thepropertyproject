import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "About",
  description: "The Property Project is a Perth social enterprise that cares about the little things.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About"
        title="The little things"
        lede="We will never get tired of doing the little things for you."
      />
      <div className="page-body">
        <div className="wrap prose">
          <p>
            We at The Property Project make this promise to you: “We will never get tired of doing the little
            things for you, because we understand sometimes those little things occupy the biggest part of your
            heart and make all the difference.”
          </p>
          <p>
            A combination of little things, done without expectation, can have a positive and lasting effect.
            It can leave you better for having dealt with us.
          </p>
          <h2>So what are the little things?</h2>
          <p>
            Little things are things you may not have realised you needed, but that are important to you, and
            that other people do not think about. When they are done unexpectedly, they give you a warm feeling
            or a sense of satisfaction.
          </p>
          <p>
            You may not notice them. We look for them, and we do them without fanfare. They could be hand
            watering the garden on a vacant property, untangling a hose, or spraying WD40 on a sticky lock.
          </p>
          <p>
            We do these things without expecting thanks. We do them so you feel valued, loved, and cared for.
            If you want to nurture a relationship, find the little things that matter to that person, and do
            something that shows you really care.
          </p>
          <p>
            The Property Project was created in 2017 by Lee Hitchcock. It is a social enterprise. Profit is
            directed to people experiencing homelessness in Perth, through the Doorways Homeless Assistance
            Program.
          </p>
          <p>
            <Link href="/about/why-choose">Why choose us</Link>
          </p>
        </div>
      </div>
    </>
  );
}
