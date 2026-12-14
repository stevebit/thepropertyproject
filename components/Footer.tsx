import Link from "next/link";
import { office } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <p className="footer-wordmark">{office.name}</p>
            <p className="footer-tagline">
              A Perth real estate agency and social enterprise built around genuine care and the little things.
            </p>
            <p className="footer-contact">
              {office.street}
              <br />
              <a className="phone-line" href={office.phoneHref}>
                {office.phone}
              </a>{" "}
              · <a href={`mailto:${office.email}`}>{office.email}</a>
            </p>
          </div>
          <nav className="footer-col" aria-label="Explore">
            <p className="footer-heading">Explore</p>
            <Link href="/buy">Homes for sale</Link>
            <Link href="/lease/for-lease">Homes for lease</Link>
            <Link href="/sell/recently-sold">Recently sold</Link>
            <Link href="/search">Search homes</Link>
          </nav>
          <nav className="footer-col" aria-label="Agency">
            <p className="footer-heading">Agency</p>
            <Link href="/about">The little things</Link>
            <Link href="/about/why-choose">Why choose us</Link>
            <Link href="/team">Team</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <nav className="footer-col" aria-label="Connect">
            <p className="footer-heading">Connect</p>
            <a href={office.facebook} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
            <a href={office.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href={office.youtube} target="_blank" rel="noopener noreferrer">
              Youtube
            </a>
            <Link href="/privacy">Privacy</Link>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>© 2026 {office.name}</p>
          <p className="footer-legal">
            {office.licence} · {office.abn}
          </p>
        </div>
      </div>
    </footer>
  );
}
