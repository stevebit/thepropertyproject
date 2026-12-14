import type { Metadata } from "next";
import Link from "next/link";
import { strataPost } from "@/lib/blog";

export const metadata: Metadata = {
  title: strataPost.title,
  description: strataPost.excerpt,
};

export default function StrataPostPage() {
  return (
    <article className="page-body">
      <div className="wrap prose">
        <header className="reveal-on-load">
          <p className="kicker">Blog</p>
          <h1>{strataPost.title}</h1>
          <p className="muted">
            <time dateTime={strataPost.dateTime}>{strataPost.date}</time>
          </p>
        </header>
        <p>
          A strata manager and a property manager do different work. People often meet both when a home is
          in a strata building.
        </p>
        <h2>Strata manager</h2>
        <p>
          A strata manager runs the building&apos;s common property. That can include shared gardens, lifts,
          building insurance, and the by-laws that apply to everyone in the scheme.
        </p>
        <h2>Property manager</h2>
        <p>
          A property manager runs the tenancy for the owner. That means finding a tenant, collecting rent,
          routine inspections, and repairs inside the lot.
        </p>
        <p>
          In an apartment, the strata manager looks after the shared building. The property manager looks
          after the owner&apos;s tenancy. This note is a short demo explanation, not legal advice.
        </p>
        <p>
          <Link href="/blog">Back to notes</Link>
        </p>
      </div>
    </article>
  );
}
