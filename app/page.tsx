import type { Metadata } from "next";
import Link from "next/link";
import { HomeListings } from "@/components/HomeListings";
import { PropertyReportBox } from "@/components/PropertyReportBox";
import { Reveal, RevealGrid } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Real Estate in Perth, With People at Heart",
  description:
    "The Property Project is a Perth agency built around genuine care, meaningful relationships, and the little things.",
};

const services = [
  {
    index: "01",
    title: "Property Sales",
    body: "Selling is a significant decision. We guide you through the process, help you understand your options, and support clear decisions.",
    href: "/sell",
    cta: "See how a sale works",
  },
  {
    index: "02",
    title: "Property Management",
    body: "We support landlords with the ongoing care of a rental home, with a focus on communication, care, and attention to detail.",
    href: "/lease",
    cta: "See property management",
  },
  {
    index: "03",
    title: "Property Leasing",
    body: "Whether you are looking for a rental or seeking tenants for an investment, we help make the leasing process straightforward.",
    href: "/lease/for-lease",
    cta: "See homes for lease",
  },
];

const successTiles = [
  { href: "/buy", label: "Sales", subtitle: "Current Perth listings", image: "/homes/jedda-road-balcatta/01.webp" },
  { href: "/sell/recently-sold", label: "Sold", subtitle: "Recent outcomes", image: "/homes/palfrey-street-brabham/01.jpg" },
  {
    href: "/about",
    label: "Property Management",
    subtitle: "Care for the little things",
    image: "/homes/oxford-street-leederville/01.jpg",
  },
  { href: "/lease/for-lease", label: "Rentals", subtitle: "Homes for lease", image: "/homes/dunedin-street-mount-hawthorn/01.jpg" },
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
      <section className="hero-editorial">
        <img
          className="hero-media"
          src="/homes/holbeck-street-doubleview/01.webp"
          alt="Warm open-plan Perth living room and kitchen"
        />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="wrap hero-inner">
          <div className="hero-copy reveal-on-load">
            <p className="hero-kicker">THE PROPERTY PROJECT · PERTH</p>
            <h1>Real Estate in Perth, With People at Heart</h1>
            <p className="hero-lede">
              The Property Project is a Perth agency built around genuine care, meaningful relationships, and
              the little things.
            </p>
            <div className="actions hero-actions">
              <Link className="btn btn-primary" href="/buy">
                See homes
              </Link>
              <Link className="btn btn-ghost-light" href="/sell/request-appraisal">
                Request an appraisal
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PropertyReportBox />

      <section className="section section-homes" aria-labelledby="sample-title">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="kicker">Featured properties</p>
                <h2 id="sample-title">Homes across Perth</h2>
              </div>
              <p className="section-note">
                Current homes for sale and for lease. <Link href="/search">Search all homes</Link>
              </p>
            </div>
          </Reveal>
          <HomeListings />
        </div>
      </section>

      <section className="band story-band" aria-labelledby="why-title">
        <div className="wrap story-grid">
          <Reveal>
          <div className="story-copy">
            <p className="kicker kicker-light">People at heart</p>
            <h2 id="why-title">Why choose The Property Project?</h2>
            <p>
              Proudly serving Perth and surrounding suburbs, The Property Project was created in 2017 by Lee
              Hitchcock as a social enterprise with a conscience. Profit is directed to people experiencing
              homelessness in Perth through the Doorways Homeless Assistance Program.
            </p>
            <p>
              Choosing an agency is about finding the right people for your next move. We take time to
              understand the goal, care for the little things, and stand behind the purpose of our work.
            </p>
            <div className="story-links">
              <Link className="btn btn-primary" href="/about/why-choose">
                Why choose us
              </Link>
              <Link className="btn btn-ghost-light" href="/about">
                The little things
              </Link>
            </div>
          </div>
          </Reveal>
          <Reveal delay={70}>
          <aside className="story-quote" aria-label="Our promise">
            <span className="quote-mark quote-mark-light" aria-hidden="true">
              &ldquo;
            </span>
            <p className="pull">
              We will never get tired of doing the little things for you, because sometimes those little
              things occupy the biggest part of your heart and make all the difference.
            </p>
            <p className="story-attrib">Our promise · Leederville, Perth</p>
          </aside>
          </Reveal>
        </div>
      </section>

      <section className="section section-surface" aria-labelledby="services-title">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="kicker">How we help</p>
                <h2 id="services-title">Our services</h2>
              </div>
              <p className="section-note">
                Thoughtful guidance for owners, buyers, landlords, and tenants across metropolitan Perth.
              </p>
            </div>
          </Reveal>
          <RevealGrid className="grid-3" preset="services">
            {services.map((service) => (
              <article className="service" key={service.title}>
                <span className="service-index" aria-hidden="true">
                  {service.index}
                </span>
                <h3>{service.title}</h3>
                <p>{service.body}</p>
                <p className="service-cta">
                  <Link className="editorial-link" href={service.href}>
                    {service.cta} <span aria-hidden="true">→</span>
                  </Link>
                </p>
              </article>
            ))}
          </RevealGrid>
        </div>
      </section>

      <section className="section" aria-labelledby="success-title">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="kicker">Explore the agency</p>
                <h2 id="success-title">Our Success</h2>
              </div>
              <p className="section-note">
                Sales, recent outcomes, property management, and homes currently open for lease.
              </p>
            </div>
          </Reveal>
          <RevealGrid className="success-grid" preset="success">
            {successTiles.map((tile) => (
              <Link key={tile.href} className="success-tile" href={tile.href}>
                <img src={tile.image} alt="" />
                <span className="success-scrim" aria-hidden="true" />
                <span className="success-caption">
                  <span className="success-label">{tile.label}</span>
                  <span className="success-sub">{tile.subtitle}</span>
                </span>
              </Link>
            ))}
          </RevealGrid>
        </div>
      </section>

      <section className="section section-surface" aria-labelledby="quotes-title">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="kicker">Testimonials</p>
                <h2 id="quotes-title">Words from our clients</h2>
              </div>
              <p className="section-note">
                Short quotes from public Google reviews on the agency website.
              </p>
            </div>
          </Reveal>
          <RevealGrid className="quotes" preset="quotes">
            {quotes.map((quote) => (
              <blockquote className="quote" key={quote.name}>
                <span className="quote-mark" aria-hidden="true">
                  &ldquo;
                </span>
                <p>{quote.text}</p>
                <footer>{quote.name}</footer>
              </blockquote>
            ))}
          </RevealGrid>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <Reveal className="wrap faq-layout">
          <div className="faq-intro">
            <p className="kicker">Common questions</p>
            <h2 id="faq-title">Questions</h2>
            <p className="section-note">
              Clear answers about how we work in Perth. Need to speak with someone directly?{" "}
              <Link href="/contact">Contact the team</Link>.
            </p>
          </div>
          <div className="faq">
            {faqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="band cta-band" aria-labelledby="appraisal-title">
        <Reveal className="wrap cta-inner">
          <div>
            <p className="kicker kicker-light">Next steps</p>
            <h2 id="appraisal-title">Request an appraisal</h2>
            <p>
              Whether you are preparing to sell or looking for calm, attentive property management in Perth,
              start with an honest appraisal.
            </p>
          </div>
          <div className="stack-actions actions cta-actions">
            <Link className="btn btn-primary" href="/sell/request-appraisal">
              Sales appraisal
            </Link>
            <Link className="btn btn-ghost-light" href="/lease/request-appraisal">
              Rental appraisal
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
