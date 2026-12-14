import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PersonPhoto } from "@/components/PersonPhoto";
import { getPerson, team } from "@/lib/team";

export function generateStaticParams() {
  return team.map((person) => ({ slug: person.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const person = getPerson(slug);
  if (!person) return { title: "Team" };
  return { title: person.name, description: `${person.name}, ${person.role}` };
}

export default async function TeamMemberPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const person = getPerson(slug);
  if (!person) notFound();

  return (
    <div className="page-body">
      <div className="wrap">
        <p className="kicker">Team</p>
        <div className="detail reveal-on-load" style={{ marginTop: "1rem" }}>
          <div className="portrait" style={{ maxWidth: "28rem" }}>
            <PersonPhoto name={person.name} src={person.photo} />
          </div>
          <div>
            <h1>{person.name}</h1>
            <p className="muted">{person.role}</p>
            <p>
              <a href={person.phoneHref}>{person.phone}</a>
            </p>
            <p className="break">
              <a href={`mailto:${person.email}`}>{person.email}</a>
            </p>
            {person.bio.split(/\n\n+/).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              <Link href="/team">All of the team</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
