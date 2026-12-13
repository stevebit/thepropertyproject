import Link from "next/link";
import { office } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <nav className="footer-links" aria-label="Footer">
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
        <p>© 2026 The Property Project</p>
      </div>
    </footer>
  );
}
