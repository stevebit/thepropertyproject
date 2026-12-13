"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { office } from "@/lib/site";

type NavLink = { href: string; label: string; external?: boolean };

const sellLinks = [
  { href: "/sell", label: "Sales" },
  { href: "/sell/request-appraisal", label: "Request appraisal" },
  { href: "/sell/recently-sold", label: "Recently sold" },
];

const leaseLinks: NavLink[] = [
  { href: "/lease", label: "Leasing and management" },
  { href: "/lease/for-lease", label: "For lease" },
  { href: "/lease/recently-leased", label: "Recently leased" },
  { href: "/lease/request-appraisal", label: "Rental appraisal" },
  { href: office.leaseChecklist, label: "Lease preparation checklist", external: true },
];

const aboutLinks = [
  { href: "/about", label: "The little things" },
  { href: "/about/why-choose", label: "Why choose us" },
  { href: "/team", label: "Team" },
];

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavGroup({
  label,
  links,
  pathname,
  onNavigate,
}: {
  label: string;
  links: NavLink[];
  pathname: string;
  onNavigate: () => void;
}) {
  const active = links.some((link) => isCurrent(pathname, link.href));

  return (
    <details
      className="nav-details"
      onToggle={(event) => {
        const current = event.currentTarget;
        if (!current.open) return;
        const header = current.closest("header");
        header?.querySelectorAll("details").forEach((item) => {
          if (item !== current) item.open = false;
        });
      }}
    >
      <summary className={active ? "is-active" : undefined}>{label}</summary>
      <div className="nav-panel">
        {links.map((link) =>
          link.external ? (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" onClick={onNavigate}>
              {link.label}
            </a>
          ) : (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              onClick={onNavigate}
            >
              {link.label}
            </Link>
          ),
        )}
      </div>
    </details>
  );
}

export function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [logoOk, setLogoOk] = useState(true);

  function closeMenus() {
    setOpen(false);
    headerRef.current?.querySelectorAll("details").forEach((item) => {
      item.open = false;
    });
  }

  useEffect(() => {
    closeMenus();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const narrow = window.matchMedia("(max-width: 959px)");
    if (!narrow.matches) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) closeMenus();
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") closeMenus();
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="wrap header-inner">
        <div className="header-bar">
          <Link href="/" className="logo-link" aria-label="The Property Project">
            {logoOk ? (
              <img
                className="logo-img"
                src={office.logo}
                alt="The Property Project"
                onError={() => setLogoOk(false)}
              />
            ) : (
              <span className="wordmark">The Property Project</span>
            )}
          </Link>
          <button
            className="menu-btn"
            type="button"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
        <nav id="site-nav" className={open ? "site-nav is-open" : "site-nav"} aria-label="Primary">
          <Link className={pathname === "/buy" ? "nav-a is-active" : "nav-a"} href="/buy" aria-current={pathname === "/buy" ? "page" : undefined} onClick={closeMenus}>
            Buy
          </Link>
          <NavGroup label="Sell" links={sellLinks} pathname={pathname} onNavigate={closeMenus} />
          <NavGroup label="Lease" links={leaseLinks} pathname={pathname} onNavigate={closeMenus} />
          <NavGroup label="About" links={aboutLinks} pathname={pathname} onNavigate={closeMenus} />
          <Link
            className={isCurrent(pathname, "/tenants") ? "nav-a is-active" : "nav-a"}
            href="/tenants/maintenance"
            aria-current={isCurrent(pathname, "/tenants") ? "page" : undefined}
            onClick={closeMenus}
          >
            Tenants
          </Link>
          <Link
            className={isCurrent(pathname, "/blog") ? "nav-a is-active" : "nav-a"}
            href="/blog"
            aria-current={isCurrent(pathname, "/blog") ? "page" : undefined}
            onClick={closeMenus}
          >
            Blog
          </Link>
          <Link
            className={pathname === "/contact" ? "nav-a is-active" : "nav-a"}
            href="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
            onClick={closeMenus}
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
