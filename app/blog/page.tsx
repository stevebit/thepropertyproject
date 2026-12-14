import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { strataPost } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes from The Property Project.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero kicker="Blog" title="Notes" lede="A short original note for this demo." />
      <div className="page-body">
        <div className="wrap">
          <Reveal>
          <article className="note-card">
            <p className="kicker">
              <time dateTime={strataPost.dateTime}>{strataPost.date}</time>
            </p>
            <h2>
              <Link href={`/blog/${strataPost.slug}`}>{strataPost.title}</Link>
            </h2>
            <p>{strataPost.excerpt}</p>
          </article>
          </Reveal>
        </div>
      </div>
    </>
  );
}
