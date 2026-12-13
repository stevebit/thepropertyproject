import type { Metadata } from "next";
import Link from "next/link";
import { HomeListings } from "@/components/HomeListings";
import { PropertyReportBox } from "@/components/PropertyReportBox";

export const metadata: Metadata = {
  title: "Real Estate in Perth, With People at Heart",
  description:
    "The Property Project is a Perth agency built around genuine care, meaningful relationships, and the little things.",
};

const successTiles = [
  { href: "/buy", label: "Sales", image: "/homes/jedda-road-balcatta/01.webp" },
  { href: "/sell/recently-sold", label: "Sold", image: "/homes/palfrey-street-brabham/01.jpg" },
  { href: "/about", label: "Property Management", image: "/homes/oxford-street-leederville/01.jpg" },
  { href: "/lease/for-lease", label: "Rentals", image: "/homes/dunedin-street-mount-hawthorn/01.jpg" },
];

const quotes = [
  {
    text: "The Property Project Perth, from the very beginning, were professional, knowledgeable, and genuinely committed to helping me find the perfect property.",
    name: "Kiran Thakur",
  },
  {
    text: "The Property Project is the far best agency we have been with as renters! The whole team is fantastic, especially Kayla, who is our agent.",
    name: "Maja Golias",
  },
  {
    text: "Jess Rogers and the property project are exceptional. Go the extra mile to assist both the owner and tenants.",
    name: "Jake Metcalfe",
  },
];

const faqs = [
  {
    q: "What areas do you service?",
    a: "We work across Perth and the surrounding metropolitan suburbs.",
  },
  {
    q: "What services do you provide?",
    a: "We provide residential sales, leasing, and property management.",
  },
  {
    q: "How do I request an appraisal?",
    a: "Use the sales appraisal form or the leasing appraisal form and leave the property details. In this demo the form is not emailed yet.",
  },
  {
    q: "Can I get a property report online?",
    a: "Enter an address in the property report on this page. The live report is not connected in this demo.",
  },
  {
    q: "How do I enquire about property management?",
    a: "Contact the team and tell us about the property you would like managed.",
  },
];

export default function HomePage() {
  return (
    <>
      <PropertyReportBox />

      <section className="hero">
        <div className="wrap">
          <p className="kicker">THE PROPERTY PROJECT</p>
          <h1>Real Estate in Perth, With People at Heart</h1>
          <p className="lede">
            The Property Project is a Perth agency built around genuine care, meaningful relationships, and
            the little things.
          </p>
          <div className="actions">
            <Link className="btn btn-primary" href="/buy">
              See homes
            </Link>
            <Link className="btn btn-line" href="/contact">
              Contact
            </Link>
            <Link className="btn btn-quiet" href="/report">
              Property report
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="services-title">
        <div className="wrap">
          <h2 id="services-title">Our services</h2>
          <div className="grid-3">
            <article className="service">
              <h3>Property Sales</h3>
              <p>
                Selling is a significant decision. We guide you through the process, help you understand your
                options, and support clear decisions.
              </p>
              <p>
                <Link href="/sell">See how a sale works</Link>
              </p>
            </article>
            <article className="service">
              <h3>Property Management</h3>
              <p>
                We support landlords with the ongoing care of a rental home, with a focus on communication,
                care, and attention to detail.
              </p>
              <p>
                <Link href="/lease">See property management</Link>
              </p>
            </article>
            <article className="service">
              <h3>Property Leasing</h3>
              <p>
                Whether you are looking for a rental or seeking tenants for an investment, we help make the
                leasing process straightforward.
              </p>
              <p>
                <Link href="/lease/for-lease">See homes for lease</Link>
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="serving-title">
        <div className="wrap">
          <h2 id="serving-title">Proudly Serving Perth and Surrounding Suburbs</h2>
          <p>
            We work across Perth&apos;s metropolitan area with owners, buyers, landlords, and tenants. Local
            knowledge helps us give relevant guidance at each stage.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="why-title">
        <div className="wrap">
          <article className="note-card">
            <h2 id="why-title">Why choose The Property Project?</h2>
            <p>
              Choosing an agency is about finding the right people for the next move. We take time to
              understand the goal, and the purpose behind the work.
            </p>
            <p>
              <Link href="/about/why-choose">Read why people choose us</Link>
            </p>
          </article>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="wrap">
          <h2 id="faq-title">Questions</h2>
          <div className="faq">
            {faqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="appraisal-title">
        <div className="wrap">
          <h2 id="appraisal-title">Request an appraisal</h2>
          <div className="stack-actions actions">
            <Link className="btn btn-primary" href="/sell/request-appraisal">
              Sales appraisal
            </Link>
            <Link className="btn btn-line" href="/lease/request-appraisal">
              Rental appraisal
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="success-title">
        <div className="wrap">
          <h2 id="success-title">Our Success</h2>
          <div className="success-grid">
            {successTiles.map((tile) => (
              <Link
                key={tile.href}
                className="success-tile"
                href={tile.href}
                style={{ backgroundImage: `url(${tile.image})` }}
              >
                <span>{tile.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="sample-title">
        <div className="wrap">
          <h2 id="sample-title">Homes</h2>
          <p className="demo-note">
            Current homes for sale and for lease. <Link href="/search">Search homes</Link>
          </p>
          <HomeListings />
        </div>
      </section>

      <section className="section" aria-labelledby="quotes-title">
        <div className="wrap">
          <h2 id="quotes-title">Testimonials</h2>
          <p className="demo-note">Short quotes from public Google reviews on the agency website.</p>
          <div className="quotes">
            {quotes.map((quote) => (
              <blockquote className="quote" key={quote.name}>
                <p>{quote.text}</p>
                <footer>{quote.name}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
